export type FigmaArtboardId = 'hero-frame' | 'design-system' | 'print-graphic';

export interface FigmaLayerConfig {
  id: string;
  label: string;
  description: string;
  visible: boolean;
}

export interface FigmaExportState {
  artboard: FigmaArtboardId;
  accentHex: string;
  garmentHex: string;
  brandTitle: string;
  headlineLine1: string;
  headlineLine2: string;
  dropLabel: string;
  specText: string;
  priceText: string;
  layersByArtboard: Record<FigmaArtboardId, FigmaLayerConfig[]>;
}

export interface ArtboardMeta {
  id: FigmaArtboardId;
  label: string;
  dimensions: string;
  width: number;
  height: number;
  fileName: string;
}

export const ARTBOARD_LIST: ArtboardMeta[] = [
  {
    id: 'hero-frame',
    label: 'Hero Artboard',
    dimensions: '1440 × 900',
    width: 1440,
    height: 900,
    fileName: 'weft-drop04-hero-figma.svg',
  },
  {
    id: 'design-system',
    label: 'Design System',
    dimensions: '1440 × 1040',
    width: 1440,
    height: 1040,
    fileName: 'weft-design-system-figma.svg',
  },
  {
    id: 'print-graphic',
    label: 'Garment Blueprint',
    dimensions: '1000 × 1160',
    width: 1000,
    height: 1160,
    fileName: 'weft-320gsm-blueprint-figma.svg',
  },
];

export const ACCENT_SWATCHES = [
  { name: 'Terracotta', hex: '#C2411A' },
  { name: 'Espresso', hex: '#171513' },
  { name: 'Umber', hex: '#6E4B3A' },
  { name: 'Olive', hex: '#595D4B' },
] as const;

export const GARMENT_SWATCHES = [
  { name: 'Obsidian', hex: '#232221' },
  { name: 'Raw Bone', hex: '#EAE2D3' },
  { name: 'Washed Olive', hex: '#5E6250' },
  { name: 'Warm Slate', hex: '#585A5C' },
] as const;

export function createInitialFigmaExportState(): FigmaExportState {
  return {
    artboard: 'hero-frame',
    accentHex: '#C2411A',
    garmentHex: '#232221',
    brandTitle: 'WĒFT®',
    headlineLine1: 'Heavyweight tees',
    headlineLine2: 'cut at 320 GSM',
    dropLabel: 'DROP 04 // 320 GSM HEAVYWEIGHT',
    specText: '100% Combed Cotton · Boxy Drop-Shoulder Cut',
    priceText: '₹1,899',
    layersByArtboard: {
      'hero-frame': [
        {
          id: '01_Canvas_Background',
          label: 'Canvas background',
          description: 'Warm Cream #F6F1E7 base artboard',
          visible: true,
        },
        {
          id: '02_Navbar',
          label: 'Floating header',
          description: 'Logo, 4 nav links, and bag button',
          visible: true,
        },
        {
          id: '03_Drop_Pill',
          label: 'Drop status pill',
          description: 'Terracotta dot + editable drop label',
          visible: true,
        },
        {
          id: '04_Hero_Headline',
          label: 'Display headline',
          description: 'Editable Syne 2-line hero headline',
          visible: true,
        },
        {
          id: '05_Garment_Stage',
          label: 'Garment silhouette',
          description: 'Studio frame + editable boxy tee vector',
          visible: true,
        },
        {
          id: '06_Finish_Toggle',
          label: 'Finish switcher',
          description: 'Obsidian / Raw Bone / Washed Olive bar',
          visible: true,
        },
        {
          id: '07_Bottom_CTA_Bar',
          label: 'Bottom spec & CTA',
          description: 'Specs, price, primary button, scroll cue',
          visible: true,
        },
      ],
      'design-system': [
        {
          id: '01_Canvas_Background',
          label: 'Canvas background',
          description: 'Warm Cream #F6F1E7 token board',
          visible: true,
        },
        {
          id: '02_Header_Banner',
          label: 'System header',
          description: 'Brand mark and edition metadata',
          visible: true,
        },
        {
          id: '03_Color_Tokens',
          label: 'Color palette',
          description: '8 WCAG AA verified editorial swatches',
          visible: true,
        },
        {
          id: '04_Typography_Scale',
          label: 'Typography scale',
          description: 'Syne, DM Sans, and JetBrains Mono specs',
          visible: true,
        },
        {
          id: '05_UI_Components',
          label: 'UI controls',
          description: 'Buttons, category tabs, and input specs',
          visible: true,
        },
      ],
      'print-graphic': [
        {
          id: '01_Canvas_Background',
          label: 'Artboard background',
          description: 'Studio #EFE8DA blueprint sheet',
          visible: true,
        },
        {
          id: '02_Grid_Border',
          label: 'Technical frame',
          description: 'Hairline Swiss grid borders and crop marks',
          visible: true,
        },
        {
          id: '03_Garment_Pattern',
          label: 'Tee vector pattern',
          description: 'Editable boxy drop-shoulder silhouette',
          visible: true,
        },
        {
          id: '04_Callout_Markers',
          label: 'Construction markers',
          description: 'Collar, shoulder drop, terry, puff-ink pins',
          visible: true,
        },
        {
          id: '05_Spec_Typography',
          label: 'Editable spec copy',
          description: 'Live text dimensions and fabric notes',
          visible: true,
        },
      ],
    },
  };
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function sanitizeHexColor(hex: string, fallback: string): string {
  return /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toUpperCase() : fallback;
}

export function toggleLayerVisibility(
  layers: FigmaLayerConfig[],
  layerId: string
): FigmaLayerConfig[] {
  return layers.map((layer) =>
    layer.id === layerId ? { ...layer, visible: !layer.visible } : layer
  );
}

export function moveLayer(
  layers: FigmaLayerConfig[],
  layerId: string,
  direction: 'up' | 'down'
): FigmaLayerConfig[] {
  const index = layers.findIndex((layer) => layer.id === layerId);
  if (index === -1) return layers;
  const targetIndex = direction === 'up' ? index + 1 : index - 1;
  if (targetIndex < 0 || targetIndex >= layers.length) return layers;
  const next = [...layers];
  const [moved] = next.splice(index, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

function getWeftMonogramMarkup(x: number, y: number, scale: number, ink: string, accent: string): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
      <rect x="2" y="2" width="32" height="32" fill="none" stroke="${ink}" stroke-width="2.6"/>
      <path d="M9 10 V25 H22" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="square"/>
      <path d="M27 26 V11 H14" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="square"/>
      <rect x="16" y="16" width="4" height="4" fill="${accent}"/>
    </g>`;
}

function getGarmentVectorMarkup(
  x: number,
  y: number,
  scale: number,
  fill: string,
  stroke: string
): string {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M150 58 C170 84, 230 84, 250 58 L302 74 L356 168 L298 198 L282 162 L286 334 L114 334 L118 162 L102 198 L44 168 L98 74 Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="miter"/>
      <path d="M150 58 C170 96, 230 96, 250 58" fill="none" stroke="${stroke}" stroke-width="2.2" stroke-opacity="0.45"/>
      <path d="M140 62 C164 106, 236 106, 260 62" fill="none" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="4 3" stroke-opacity="0.35"/>
      <line x1="98" y1="74" x2="118" y2="162" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="5 3" stroke-opacity="0.4"/>
      <line x1="302" y1="74" x2="282" y2="162" stroke="${stroke}" stroke-width="1.5" stroke-dasharray="5 3" stroke-opacity="0.4"/>
      <line x1="115" y1="320" x2="285" y2="320" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="4 3" stroke-opacity="0.35"/>
    </g>`;
}

function renderHeroLayers(state: FigmaExportState): Record<string, string> {
  const accent = sanitizeHexColor(state.accentHex, '#C2411A');
  const garment = sanitizeHexColor(state.garmentHex, '#232221');
  const garmentStroke = garment === '#EAE2D3' ? '#171513' : '#171513';
  const brand = escapeXml(state.brandTitle);
  const h1a = escapeXml(state.headlineLine1);
  const h1b = escapeXml(state.headlineLine2);
  const drop = escapeXml(state.dropLabel);
  const spec = escapeXml(state.specText);
  const price = escapeXml(state.priceText);

  return {
    '01_Canvas_Background': `  <g id="01_Canvas_Background">
    <rect x="0" y="0" width="1440" height="900" fill="#F6F1E7"/>
  </g>`,
    '02_Navbar': `  <g id="02_Navbar">
    ${getWeftMonogramMarkup(48, 22, 0.72, '#171513', accent)}
    <text x="82" y="42" fill="#171513" font-family="Syne, sans-serif" font-size="18" font-weight="800" letter-spacing="0.5">${brand}</text>
    <text x="580" y="41" fill="#524C44" font-family="DM Sans, sans-serif" font-size="14" font-weight="500">Drop 04</text>
    <text x="664" y="41" fill="#524C44" font-family="DM Sans, sans-serif" font-size="14" font-weight="500">Craft</text>
    <text x="734" y="41" fill="#524C44" font-family="DM Sans, sans-serif" font-size="14" font-weight="500">Lookbook</text>
    <text x="832" y="41" fill="#524C44" font-family="DM Sans, sans-serif" font-size="14" font-weight="500">Fit</text>
    <rect x="1282" y="18" width="110" height="36" fill="#171513"/>
    <text x="1337" y="41" text-anchor="middle" fill="#F6F1E7" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500">BAG (0)</text>
  </g>`,
    '03_Drop_Pill': `  <g id="03_Drop_Pill">
    <rect x="572" y="88" width="296" height="30" rx="15" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.14"/>
    <circle cx="592" cy="103" r="4" fill="${accent}"/>
    <text x="728" y="107" text-anchor="middle" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="11" font-weight="500" letter-spacing="0.6">${drop}</text>
  </g>`,
    '04_Hero_Headline': `  <g id="04_Hero_Headline">
    <text x="720" y="176" text-anchor="middle" fill="#171513" font-family="Syne, sans-serif" font-size="50" font-weight="800" letter-spacing="-1.4">${h1a}</text>
    <text x="720" y="228" text-anchor="middle" fill="#171513" font-family="Syne, sans-serif" font-size="50" font-weight="800" letter-spacing="-1.4">${h1b}</text>
  </g>`,
    '05_Garment_Stage': `  <g id="05_Garment_Stage">
    <rect x="490" y="256" width="460" height="460" fill="#EFE8DA" stroke="#171513" stroke-opacity="0.12"/>
    ${getGarmentVectorMarkup(510, 276, 1.05, garment, garmentStroke)}
  </g>`,
    '06_Finish_Toggle': `  <g id="06_Finish_Toggle">
    <rect x="536" y="734" width="368" height="38" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.12"/>
    <rect x="541" y="739" width="110" height="28" fill="${garment === '#232221' ? '#171513' : 'none'}"/>
    <circle cx="558" cy="753" r="4.5" fill="#232221" stroke="${garment === '#232221' ? '#F6F1E7' : '#171513'}" stroke-opacity="0.45"/>
    <text x="570" y="757" fill="${garment === '#232221' ? '#F6F1E7' : '#524C44'}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="500">OBSIDIAN</text>
    <rect x="655" y="739" width="112" height="28" fill="${garment === '#EAE2D3' ? '#171513' : 'none'}"/>
    <circle cx="672" cy="753" r="4.5" fill="#EAE2D3" stroke="#171513" stroke-opacity="0.3"/>
    <text x="684" y="757" fill="${garment === '#EAE2D3' ? '#F6F1E7' : '#524C44'}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="500">RAW BONE</text>
    <rect x="771" y="739" width="128" height="28" fill="${garment === '#5E6250' ? '#171513' : 'none'}"/>
    <circle cx="788" cy="753" r="4.5" fill="#5E6250" stroke="#171513" stroke-opacity="0.3"/>
    <text x="800" y="757" fill="${garment === '#5E6250' ? '#F6F1E7' : '#524C44'}" font-family="JetBrains Mono, monospace" font-size="11" font-weight="500">WASHED OLIVE</text>
  </g>`,
    '07_Bottom_CTA_Bar': `  <g id="07_Bottom_CTA_Bar">
    <line x1="48" y1="802" x2="1392" y2="802" stroke="#171513" stroke-opacity="0.12"/>
    <text x="48" y="846" fill="#524C44" font-family="DM Sans, sans-serif" font-size="14">${spec} · ${price}</text>
    <rect x="442" y="820" width="166" height="42" fill="${accent}"/>
    <text x="525" y="846" text-anchor="middle" fill="#FBF8F2" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500">SHOP DROP 04 →</text>
    <text x="1318" y="832" text-anchor="middle" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="0.8">SCROLL TO EXPLORE</text>
    <line x1="1318" y1="842" x2="1318" y2="872" stroke="${accent}" stroke-width="1.5"/>
  </g>`,
  };
}

function renderDesignSystemLayers(state: FigmaExportState): Record<string, string> {
  const accent = sanitizeHexColor(state.accentHex, '#C2411A');
  const brand = escapeXml(state.brandTitle);
  const swatches = [
    { name: 'Warm Cream', hex: '#F6F1E7', role: 'Canvas' },
    { name: 'Alabaster Ivory', hex: '#FBF8F2', role: 'Card Surface' },
    { name: 'Warm Sand', hex: '#ECE4D5', role: 'Tonal Band' },
    { name: 'Studio Backdrop', hex: '#EFE8DA', role: 'Hero Stage' },
    { name: 'Deep Espresso', hex: '#171513', role: 'Primary Ink' },
    { name: 'Warm Umber', hex: '#524C44', role: 'Muted Text' },
    { name: 'Burnt Terracotta', hex: accent, role: 'Accent CTA' },
    { name: 'Warm Stone', hex: '#DED7CB', role: 'Hairline Rule' },
  ];

  const swatchNodes = swatches
    .map((sw, i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 64 + col * 336;
      const y = 264 + row * 172;
      return `    <g id="Swatch_${sw.name.replace(/\s+/g, '_')}">
      <rect x="${x}" y="${y}" width="304" height="148" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.14"/>
      <rect x="${x + 14}" y="${y + 14}" width="276" height="72" fill="${sw.hex}" stroke="#171513" stroke-opacity="0.12"/>
      <text x="${x + 14}" y="${y + 112}" fill="#171513" font-family="DM Sans, sans-serif" font-size="15" font-weight="600">${sw.name}</text>
      <text x="${x + 14}" y="${y + 132}" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="12">${sw.hex} · ${sw.role}</text>
    </g>`;
    })
    .join('\n');

  return {
    '01_Canvas_Background': `  <g id="01_Canvas_Background">
    <rect x="0" y="0" width="1440" height="1040" fill="#F6F1E7"/>
  </g>`,
    '02_Header_Banner': `  <g id="02_Header_Banner">
    ${getWeftMonogramMarkup(64, 56, 1.1, '#171513', accent)}
    <text x="122" y="88" fill="#171513" font-family="Syne, sans-serif" font-size="36" font-weight="800">${brand} Design System</text>
    <text x="1376" y="84" text-anchor="end" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="12">DROP 04 · EDITORIAL TOKENS · 1440PX GRID</text>
    <line x1="64" y1="136" x2="1376" y2="136" stroke="#171513" stroke-opacity="0.14"/>
    <text x="64" y="218" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" letter-spacing="1">01 / COLOR PALETTE</text>
  </g>`,
    '03_Color_Tokens': `  <g id="03_Color_Tokens">
${swatchNodes}
  </g>`,
    '04_Typography_Scale': `  <g id="04_Typography_Scale">
    <text x="64" y="658" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" letter-spacing="1">02 / TYPOGRAPHY</text>
    <rect x="64" y="676" width="640" height="296" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.14"/>
    <text x="92" y="738" fill="#171513" font-family="Syne, sans-serif" font-size="40" font-weight="800">Syne ExtraBold</text>
    <text x="92" y="764" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="12">Display · 800 · -0.03em tracking</text>
    <line x1="92" y1="792" x2="676" y2="792" stroke="#171513" stroke-opacity="0.12"/>
    <text x="92" y="838" fill="#171513" font-family="DM Sans, sans-serif" font-size="24" font-weight="500">DM Sans Editorial Body</text>
    <text x="92" y="864" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="12">UI &amp; Copy · 400–600 · 15–16px base</text>
    <line x1="92" y1="892" x2="676" y2="892" stroke="#171513" stroke-opacity="0.12"/>
    <text x="92" y="932" fill="#171513" font-family="JetBrains Mono, monospace" font-size="16" font-weight="500">JETBRAINS MONO · 320 GSM · ₹1,899</text>
    <text x="92" y="954" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="12">Technical specs, pricing &amp; labels</text>
  </g>`,
    '05_UI_Components': `  <g id="05_UI_Components">
    <text x="736" y="658" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" letter-spacing="1">03 / CONTROLS &amp; SURFACES</text>
    <rect x="736" y="676" width="640" height="296" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.14"/>
    <rect x="768" y="716" width="184" height="46" fill="${accent}"/>
    <text x="860" y="744" text-anchor="middle" fill="#FBF8F2" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500">SHOP DROP 04 →</text>
    <rect x="972" y="716" width="164" height="46" fill="#171513"/>
    <text x="1054" y="744" text-anchor="middle" fill="#F6F1E7" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500">BAG (0)</text>
    <rect x="1156" y="716" width="184" height="46" fill="#F6F1E7" stroke="#171513" stroke-opacity="0.24"/>
    <text x="1248" y="744" text-anchor="middle" fill="#171513" font-family="DM Sans, sans-serif" font-size="13" font-weight="500">Secondary Action</text>
    <rect x="768" y="796" width="572" height="52" fill="#ECE4D5" stroke="#171513" stroke-opacity="0.12"/>
    <rect x="774" y="802" width="110" height="40" fill="#171513"/>
    <text x="829" y="827" text-anchor="middle" fill="#F6F1E7" font-family="DM Sans, sans-serif" font-size="13" font-weight="500">All</text>
    <text x="952" y="827" text-anchor="middle" fill="#524C44" font-family="DM Sans, sans-serif" font-size="13">Oversized</text>
    <text x="1072" y="827" text-anchor="middle" fill="#524C44" font-family="DM Sans, sans-serif" font-size="13">Graphic</text>
    <text x="1192" y="827" text-anchor="middle" fill="#524C44" font-family="DM Sans, sans-serif" font-size="13">Essentials</text>
    <text x="1296" y="827" text-anchor="middle" fill="#524C44" font-family="DM Sans, sans-serif" font-size="13">Acid Wash</text>
    <rect x="768" y="882" width="380" height="48" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.24"/>
    <text x="786" y="911" fill="#524C44" font-family="DM Sans, sans-serif" font-size="14">you@studio.com</text>
    <rect x="1160" y="882" width="180" height="48" fill="${accent}"/>
    <text x="1250" y="911" text-anchor="middle" fill="#FBF8F2" font-family="DM Sans, sans-serif" font-size="13" font-weight="500">Join Waitlist →</text>
  </g>`,
  };
}

function renderBlueprintLayers(state: FigmaExportState): Record<string, string> {
  const accent = sanitizeHexColor(state.accentHex, '#C2411A');
  const garment = sanitizeHexColor(state.garmentHex, '#232221');
  const brand = escapeXml(state.brandTitle);
  const spec = escapeXml(state.specText);
  const price = escapeXml(state.priceText);

  return {
    '01_Canvas_Background': `  <g id="01_Canvas_Background">
    <rect x="0" y="0" width="1000" height="1160" fill="#EFE8DA"/>
  </g>`,
    '02_Grid_Border': `  <g id="02_Grid_Border">
    <rect x="44" y="44" width="912" height="1072" fill="#FBF8F2" stroke="#171513" stroke-opacity="0.18"/>
    <line x1="44" y1="152" x2="956" y2="152" stroke="#171513" stroke-opacity="0.14"/>
    <line x1="44" y1="954" x2="956" y2="954" stroke="#171513" stroke-opacity="0.14"/>
    <line x1="500" y1="954" x2="500" y2="1116" stroke="#171513" stroke-opacity="0.14"/>
    <text x="76" y="106" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600" letter-spacing="1.2">${brand} · WFT-BOXY-04</text>
    <text x="924" y="106" text-anchor="end" fill="#524C44" font-family="JetBrains Mono, monospace" font-size="13">SIZE L · 320 GSM PATTERN</text>
  </g>`,
    '03_Garment_Pattern': `  <g id="03_Garment_Pattern">
    ${getGarmentVectorMarkup(120, 178, 1.9, garment, '#171513')}
    <line x1="336" y1="872" x2="664" y2="872" stroke="#171513" stroke-opacity="0.45" stroke-dasharray="5 4"/>
    <line x1="336" y1="860" x2="336" y2="884" stroke="#171513" stroke-opacity="0.6"/>
    <line x1="664" y1="860" x2="664" y2="884" stroke="#171513" stroke-opacity="0.6"/>
    <text x="500" y="906" text-anchor="middle" fill="#171513" font-family="JetBrains Mono, monospace" font-size="14">CHEST WIDTH: 62 CM</text>
    <line x1="816" y1="288" x2="816" y2="812" stroke="#171513" stroke-opacity="0.45" stroke-dasharray="5 4"/>
    <line x1="804" y1="288" x2="828" y2="288" stroke="#171513" stroke-opacity="0.6"/>
    <line x1="804" y1="812" x2="828" y2="812" stroke="#171513" stroke-opacity="0.6"/>
    <text x="852" y="550" text-anchor="middle" fill="#171513" font-family="JetBrains Mono, monospace" font-size="14" transform="rotate(90 852 550)">BODY LENGTH: 73 CM</text>
  </g>`,
    '04_Callout_Markers': `  <g id="04_Callout_Markers">
    <circle cx="500" cy="322" r="24" fill="${accent}"/>
    <text x="500" y="328" text-anchor="middle" fill="#FBF8F2" font-family="JetBrains Mono, monospace" font-size="15" font-weight="600">01</text>
    <circle cx="320" cy="400" r="24" fill="#171513"/>
    <text x="320" y="406" text-anchor="middle" fill="#F6F1E7" font-family="JetBrains Mono, monospace" font-size="15" font-weight="600">02</text>
    <circle cx="566" cy="596" r="24" fill="#171513"/>
    <text x="566" y="602" text-anchor="middle" fill="#F6F1E7" font-family="JetBrains Mono, monospace" font-size="15" font-weight="600">03</text>
  </g>`,
    '05_Spec_Typography': `  <g id="05_Spec_Typography">
    <text x="76" y="1008" fill="#171513" font-family="Syne, sans-serif" font-size="24" font-weight="800">Anatomy of 320 GSM</text>
    <text x="76" y="1040" fill="#524C44" font-family="DM Sans, sans-serif" font-size="15">${spec}</text>
    <text x="76" y="1076" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="15" font-weight="600">${price} · LIMITED BATCH 300 PCS</text>
    <text x="536" y="1002" fill="#171513" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">01 — 2.5 CM 2×2 RECOVERY RIB COLLAR</text>
    <text x="536" y="1038" fill="#171513" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">02 — +6.5 CM DROPPED SHOULDER SEAM</text>
    <text x="536" y="1074" fill="#171513" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">03 — PRE-SHRUNK FRENCH TERRY COTTON</text>
  </g>`,
  };
}

export function buildFigmaSvg(state: FigmaExportState): string {
  const meta =
    ARTBOARD_LIST.find((item) => item.id === state.artboard) ?? ARTBOARD_LIST[0];
  const layerMap =
    state.artboard === 'hero-frame'
      ? renderHeroLayers(state)
      : state.artboard === 'design-system'
      ? renderDesignSystemLayers(state)
      : renderBlueprintLayers(state);

  const orderedLayers = state.layersByArtboard[state.artboard]
    .filter((layer) => layer.visible && layerMap[layer.id])
    .map((layer) => layerMap[layer.id])
    .join('\n');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${meta.width}" height="${meta.height}" viewBox="0 0 ${meta.width} ${meta.height}">
  <title>${escapeXml(state.brandTitle)} — ${escapeXml(meta.label)}</title>
${orderedLayers}
</svg>`;
}

export function buildWeftDesignTokensJson(state: FigmaExportState): string {
  const accent = sanitizeHexColor(state.accentHex, '#C2411A');
  const garment = sanitizeHexColor(state.garmentHex, '#232221');
  const tokens = {
    $schema: 'https://design-tokens.github.io/community-group/format/',
    brand: {
      name: { value: state.brandTitle, type: 'text' },
      dropLabel: { value: state.dropLabel, type: 'text' },
    },
    color: {
      canvas: { value: '#F6F1E7', type: 'color', description: 'Warm Cream primary canvas' },
      surface: { value: '#FBF8F2', type: 'color', description: 'Alabaster Ivory cards and panels' },
      sand: { value: '#ECE4D5', type: 'color', description: 'Warm Sand alternating bands' },
      studio: { value: '#EFE8DA', type: 'color', description: 'Hero studio backdrop' },
      inkPrimary: { value: '#171513', type: 'color', description: 'Deep Espresso Charcoal ink' },
      inkMuted: { value: '#524C44', type: 'color', description: 'Warm Umber Grey (>7:1 on cream)' },
      accent: { value: accent, type: 'color', description: 'Primary interactive CTA accent' },
      garmentFinish: { value: garment, type: 'color', description: 'Selected garment swatch' },
      borderHairline: { value: 'rgba(24, 22, 19, 0.12)', type: 'color' },
    },
    typography: {
      display: { fontFamily: 'Syne', fontWeight: 800, letterSpacing: '-0.03em' },
      sans: { fontFamily: 'DM Sans', fontWeight: 400, baseSize: '15px' },
      mono: { fontFamily: 'JetBrains Mono', fontWeight: 500, letterSpacing: '0.04em' },
    },
    layout: {
      maxWidth: { value: '1440px', type: 'dimension' },
      sheetRadiusDesktop: { value: '40px', type: 'borderRadius' },
      sheetRadiusMobile: { value: '28px', type: 'borderRadius' },
    },
  };
  return JSON.stringify(tokens, null, 2);
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
