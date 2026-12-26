import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFigmaSvg,
  buildWeftDesignTokensJson,
  createInitialFigmaExportState,
  escapeXml,
  moveLayer,
  sanitizeHexColor,
  svgToDataUrl,
  toggleLayerVisibility,
} from './figmaSvgBuilder';

test('escapeXml escapes special characters cleanly for valid SVG text', () => {
  assert.equal(escapeXml('Tees & Tees <320> "Boxy" \'Cut\''), 'Tees &amp; Tees &lt;320&gt; &quot;Boxy&quot; &apos;Cut&apos;');
});

test('sanitizeHexColor validates 6-digit hex and falls back safely', () => {
  assert.equal(sanitizeHexColor('#c2411a', '#000000'), '#C2411A');
  assert.equal(sanitizeHexColor('red;position:fixed', '#C2411A'), '#C2411A');
});

test('buildFigmaSvg emits clean Figma-native SVG with named groups and editable text', () => {
  const state = createInitialFigmaExportState();
  const svg = buildFigmaSvg(state);
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(svg, /id="04_Hero_Headline"/);
  assert.match(svg, /<text[^>]*>Heavyweight tees<\/text>/);
  assert.doesNotMatch(svg, /<foreignObject/i);
  assert.doesNotMatch(svg, /var\(--/);
  assert.doesNotMatch(svg, /<script/i);
});

test('toggleLayerVisibility hides targeted layer from SVG output', () => {
  const state = createInitialFigmaExportState();
  state.layersByArtboard['hero-frame'] = toggleLayerVisibility(
    state.layersByArtboard['hero-frame'],
    '03_Drop_Pill'
  );
  const svg = buildFigmaSvg(state);
  assert.doesNotMatch(svg, /id="03_Drop_Pill"/);
  assert.match(svg, /id="04_Hero_Headline"/);
});

test('moveLayer reorders SVG layer stack order deterministically', () => {
  const state = createInitialFigmaExportState();
  state.layersByArtboard['hero-frame'] = moveLayer(
    state.layersByArtboard['hero-frame'],
    '03_Drop_Pill',
    'up'
  );
  const svg = buildFigmaSvg(state);
  assert.ok(svg.indexOf('id="04_Hero_Headline"') < svg.indexOf('id="03_Drop_Pill"'));
});

test('buildWeftDesignTokensJson emits valid design tokens reflecting edited colors', () => {
  const state = createInitialFigmaExportState();
  state.accentHex = '#595D4B';
  const parsed = JSON.parse(buildWeftDesignTokensJson(state));
  assert.equal(parsed.color.accent.value, '#595D4B');
  assert.equal(parsed.color.canvas.value, '#F6F1E7');
  assert.equal(parsed.typography.display.fontFamily, 'Syne');
});

test('svgToDataUrl encodes unicode macrons safely', () => {
  const state = createInitialFigmaExportState();
  const dataUrl = svgToDataUrl(buildFigmaSvg(state));
  assert.ok(dataUrl.startsWith('data:image/svg+xml;charset=utf-8,'));
  assert.ok(decodeURIComponent(dataUrl).includes('WĒFT®'));
});
