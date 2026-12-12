import { describe, expect, it } from 'vitest';
import {
  bytesToHex,
  hexToBytes,
  replayConformanceFixture,
  type ConformanceFixture,
  type WasmVerifierLike,
} from './conformance-verify';

describe('conformance-verify', () => {
  it('round-trips hex encoding and rejects odd/non-hex input', () => {
    const raw = hexToBytes('0xdeadbeef');
    expect(Array.from(raw)).toEqual([0xde, 0xad, 0xbe, 0xef]);
    expect(bytesToHex(raw)).toBe('deadbeef');
    expect(() => hexToBytes('abc')).toThrow();
    expect(() => hexToBytes('zzzz')).toThrow();
  });

  it('replays schema-v1 conformance vectors and checks every verdict', () => {
    const fixture: ConformanceFixture = {
      schema: 1,
      scheme: 'Threshold-ML-DSA-65',
      public_key_hex: '01020304',
      cases: [
        { name: 'valid', message_hex: '6869', signature_hex: 'aaaa', verdict: true },
        { name: 'tampered', message_hex: '686a', signature_hex: 'aaaa', verdict: false },
      ],
    };

    const verifier: WasmVerifierLike = {
      verify: (_scheme, _pk, msg, sig) => msg[1] === 0x69 && sig[0] === 0xaa,
    };

    const report = replayConformanceFixture(fixture, verifier);
    expect(report.allMatched).toBe(true);
    expect(report.matched).toBe(2);
    expect(report.total).toBe(2);
    expect(report.results.map((r) => r.actual)).toEqual([true, false]);
  });

  it('flags mismatched verdicts cleanly', () => {
    const fixture: ConformanceFixture = {
      schema: 1,
      scheme: 'CMP20-ECDSA-P256',
      public_key_hex: '0201',
      cases: [{ name: 'valid', message_hex: '01', signature_hex: '02', verdict: true }],
    };
    const report = replayConformanceFixture(fixture, { verify: () => false });
    expect(report.allMatched).toBe(false);
    expect(report.matched).toBe(0);
  });
});
