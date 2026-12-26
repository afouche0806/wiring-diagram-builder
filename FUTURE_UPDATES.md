# Future Updates

## Planned / backlog
- **Use real/live images for all components (icons/symbols)**: Replace current SVG symbol drawings with real/reference images per component type (source TBD: repo assets under `src/assets/components/...` or hosted URLs). Needs a consistent mapping (`type -> image`), sizing that preserves terminal positions (`componentLibrary` `width`/`terminals`), and testing in editor + export (PNG/PDF). Decide fallback behavior for missing assets.

- **Fix exported PNG/PDF: component/item names cut off**: Investigate/fix label truncation/cropping in exports (`ExportButton.jsx` + `DiagramNode.jsx` label rendering).
  - Likely causes: CSS `truncate`/ellipsis in cloned DOM, label text outside the cropped node bounds, tight `PAD`/font metrics differences in `html2canvas`.
  - Possible directions: avoid `truncate` in export (full/wrapped text or SVG text layer), increase/adjust crop padding to include labels, compute bounds including label area, and verify long names + export scale.
