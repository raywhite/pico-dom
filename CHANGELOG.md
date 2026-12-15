# @raywhite/pico-dom

## 1.1.1

### Patch Changes

- 47fb5a0: Lower the `parse5` and `parse5-htmlparser2-tree-adapter` floors from 8.0.1 to 8.0.0 (`^8.0.0`), so consumers can dedupe with an existing 8.0.0 install.
- 9a3f873: Ship `CHANGELOG.md` in the published package, so consumers can read release notes and upgrade steps from `node_modules`.

## 1.1.0

### Minor Changes

- d65920d: Upgrade parse5 v3 → v8 via the standalone `parse5-htmlparser2-tree-adapter`.
  Drops the static `stream` edge parse5 v3 pulled into client bundles. The public
  API (`parse`, `stringify`, `map`, `reduce`, `adapter`, exported types) is
  unchanged.

## 1.0.0

### Major Changes

- 212c283: Migrate to TypeScript; ship generated types; dual CJS/ESM exports.
