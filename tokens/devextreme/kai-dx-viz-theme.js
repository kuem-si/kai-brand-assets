// Registers the KAI viz theme and palettes for DevExtreme 26.2.3 SVG widgets (ADR 0020).
// SVG widgets (charts, gauges, RangeSelector, Sparkline, Bullet, VectorMap, Funnel, Sankey, TreeMap) write colours as
// SVG attributes, so CSS cannot theme them reliably. registerTheme/registerPalette/currentTheme are DevExtreme's public
// configuration API: nothing in DevExtreme is patched. Values: themebuilder/kai-dx-viz.json (generated from tokens by build-themes.mjs).
// Call applyVizTheme(mode) once before creating viz widgets; after a live mode change call it again (refreshTheme
// re-renders existing widgets).
import { registerTheme, currentTheme, refreshTheme } from 'devextreme/viz/themes';
import { registerPalette } from 'devextreme/viz/palette';
import viz from './kai-dx-viz.json';

const registered = new Set();
export function applyVizTheme(mode) {
  const v = viz.themes[mode];
  if (!v) throw new Error(`No KAI viz theme for mode ${mode}`);
  if (!registered.has(mode)) {
    for (const [name, palette] of Object.entries(v.palettes)) registerPalette(name, palette);
    registerTheme(v.theme, v.baseTheme);
    registered.add(mode);
  }
  currentTheme(v.theme.name);
  refreshTheme();
  return v;
}
export const vizFor = (mode) => viz.themes[mode];
