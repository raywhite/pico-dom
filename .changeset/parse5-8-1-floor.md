---
'@raywhite/pico-dom': major
---

Raise the `parse5` floor to `^8.1.1` and `parse5-htmlparser2-tree-adapter` to `^8.0.2`, so pico-dom always brings a single `entities` 9.

`stringify` now escapes `<` and `>` in attribute values as `&lt;` and `&gt;` (parse5 8.1 serialises attributes with entities 9's `escapeAttribute`). `<a title="a<b">` stringifies to `<a title="a&lt;b">`, where parse5 8.0 left it as `<a title="a<b">`. Text, comments, `<script>`, `<style>` and `<textarea>` output is unchanged. Browsers parse both forms to the same attribute value.

Fresh installs of 1.1.x already resolve parse5 8.1.1 and produce this output; this release makes it the only output.

To upgrade: update any snapshots or string comparisons of `stringify` output whose attribute values contain `<` or `>`. If you depend on `entities` directly, move it to `^9` to share pico-dom's copy.
