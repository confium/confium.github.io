---
name: Plugin sandboxes
description: "Plugin isolation — WASM (wasmtime capability model) and out-of-process (subprocess IPC) sandboxes."
install_command: "cargo add confium-sandbox-wasm confium-sandbox-process"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-sandbox-wasm"
weight: 21
---

Two isolation crates: `confium-sandbox-wasm` runs a plugin in wasmtime
under a capability model; `confium-sandbox-process` runs it as a
subprocess over IPC. See [engine mechanics](/docs/mechanics/engine/).
