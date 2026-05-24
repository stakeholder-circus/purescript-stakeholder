# Toolchain

PureScript native validation uses Homebrew `purescript` plus an existing local Node runtime for CLI execution.

## Proven commands

- `purs --version`
- `node --version`
- `purs compile src/Main.purs -o output`
- `make compiler-proof`
- `make test`

Toolchain source: Homebrew bottled `purescript` 0.15.15 and existing Node. Docker, Nix, Spago, npm packages, and PureScript package dependencies are not required for the current deterministic first tranche.
