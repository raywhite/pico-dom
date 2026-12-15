# @raywhite/pico-dom

## 2.0.0

### Major Changes

- c93dacc: Raise the `parse5` floor to `^8.1.1` and `parse5-htmlparser2-tree-adapter` to `^8.0.2`, so pico-dom always brings a single `entities` 9.

  `stringify` now escapes `<` and `>` in attribute values as `&lt;` and `&gt;` (parse5 8.1 serialises attributes with entities 9's `escapeAttribute`). `<a title="a<b">` stringifies to `<a title="a&lt;b">`, where parse5 8.0 left it as `<a title="a<b">`. Text, comments, `<script>`, `<style>` and `<textarea>` output is unchanged. Browsers parse both forms to the same attribute value.

  Fresh installs of 1.1.x already resolve parse5 8.1.1 and produce this output; this release makes it the only output.

  To upgrade: update any snapshots or string comparisons of `stringify` output whose attribute values contain `<` or `>`. If you depend on `entities` directly, move it to `^9` to share pico-dom's copy.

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
