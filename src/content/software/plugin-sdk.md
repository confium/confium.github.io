---
name: Plugin SDK
description: "Rust plugin SDK — confium-api and the confium-macros proc-macro pair (#[plugin_interface], #[export])."
install_command: "cargo add confium-api confium-macros"
repo_url: "https://github.com/confium/confium/tree/main/crates/confium-api"
weight: 20
---

The plugin SDK lets an author write a provider for one of the eight core
FFI interfaces with a proc-macro pair: `#[plugin_interface(name = "...")]`
and `#[export]`. See [engine mechanics](/docs/mechanics/engine/) and the
[plugins page](/plugins/).
