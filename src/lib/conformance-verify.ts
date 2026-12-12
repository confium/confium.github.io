export interface ConformanceCase {
  name: string;
  message_hex: string;
  signature_hex: string;
  verdict: boolean;
}

export interface ConformanceFixture {
  schema: number;
  scheme: string;
  public_key_hex: string;
  cases: ConformanceCase[];
}

export interface CaseVerdict {
  name: string;
  expected: boolean;
  actual: boolean;
  matched: boolean;
}

export interface FixtureReplayReport {
  scheme: string;
  total: number;
  matched: number;
  allMatched: boolean;
  results: CaseVerdict[];
}

export interface WasmVerifierLike {
  verify?: (
    scheme: string,
    publicKey: Uint8Array,
    message: Uint8Array,
    signature: Uint8Array,
  ) => boolean;
  MlDsaVerifier?: new (params: string) => {
    verify: (pk: Uint8Array, msg: Uint8Array, sig: Uint8Array) => boolean;
    free?: () => void;
  };
  EcdsaVerifier?: new (curve: string) => {
    verify: (pk: Uint8Array, msg: Uint8Array, sig: Uint8Array) => boolean;
    free?: () => void;
  };
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim().replace(/^0x/i, '');
  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) {
    throw new Error(`invalid hex string of length ${clean.length}`);
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function verifySingleVector(
  wasm: WasmVerifierLike,
  scheme: string,
  pk: Uint8Array,
  msg: Uint8Array,
  sig: Uint8Array,
): boolean {
  if (typeof wasm.verify === 'function') {
    return wasm.verify(scheme, pk, msg, sig);
  }
  const upper = scheme.trim().toUpperCase();
  if (upper.includes('ML-DSA') && wasm.MlDsaVerifier) {
    const param = upper.replace('THRESHOLD-', '');
    const vk = new wasm.MlDsaVerifier(param);
    try {
      return vk.verify(pk, msg, sig);
    } catch {
      return false;
    } finally {
      vk.free?.();
    }
  }
  if (upper.includes('ECDSA') && wasm.EcdsaVerifier) {
    const vk = new wasm.EcdsaVerifier(upper);
    try {
      return vk.verify(pk, msg, sig);
    } catch {
      return false;
    } finally {
      vk.free?.();
    }
  }
  throw new Error(`loaded @confium/confium-wasm build does not expose verifier for ${scheme}`);
}

export function replayConformanceFixture(
  fixture: ConformanceFixture,
  wasm: WasmVerifierLike,
): FixtureReplayReport {
  if (fixture.schema !== 1) {
    throw new Error(`unsupported conformance fixture schema ${fixture.schema}`);
  }
  const pk = hexToBytes(fixture.public_key_hex);
  const results: CaseVerdict[] = fixture.cases.map((tc) => {
    const msg = hexToBytes(tc.message_hex);
    const sig = hexToBytes(tc.signature_hex);
    const actual = verifySingleVector(wasm, fixture.scheme, pk, msg, sig);
    return {
      name: tc.name,
      expected: tc.verdict,
      actual,
      matched: actual === tc.verdict,
    };
  });
  const matched = results.filter((r) => r.matched).length;
  return {
    scheme: fixture.scheme,
    total: results.length,
    matched,
    allMatched: matched === results.length,
    results,
  };
}
