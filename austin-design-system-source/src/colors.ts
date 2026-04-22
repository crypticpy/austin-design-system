export type AustinColorCategory = 'official' | 'supporting' | 'extended';

export interface AustinBrandColor {
  category: AustinColorCategory;
  name: string;
  slug: string;
  hex: `#${string}`;
  rgb: readonly [number, number, number];
  cmyk: readonly [number, number, number, number];
  pms: string | null;
  usage: string;
  contrast: {
    onWhite: number;
    onBlack: number;
    onFadedWhite: number;
  };
}

export const AUSTIN_COLORS = [
  {
    category: 'official',
    name: 'Logo Blue',
    slug: 'logo-blue',
    hex: '#44499C',
    rgb: [68, 73, 156],
    cmyk: [87, 83, 1, 0],
    pms: "2117C",
    usage: "Primary brand blue. Use for brand identity, headers, primary accents, and dark-on-light emphasis.",
    contrast: { onWhite: 7.84, onBlack: 2.68, onFadedWhite: 7.26 },
  },
  {
    category: 'official',
    name: 'Logo Green',
    slug: 'logo-green',
    hex: '#009F4D',
    rgb: [0, 159, 77],
    cmyk: [84, 10, 98, 1],
    pms: "7482C",
    usage: "Primary brand green. Use for brand identity, growth/service cues, and paired logo applications. Use cautiously for white text.",
    contrast: { onWhite: 3.46, onBlack: 6.07, onFadedWhite: 3.21 },
  },
  {
    category: 'official',
    name: 'Faded White',
    slug: 'faded-white',
    hex: '#F7F6F5',
    rgb: [247, 246, 245],
    cmyk: [1, 1, 1, 1],
    pms: null,
    usage: "Warm off-white page background and neutral surface color.",
    contrast: { onWhite: 1.08, onBlack: 19.46, onFadedWhite: 1.0 },
  },
  {
    category: 'supporting',
    name: 'Compliant Green',
    slug: 'compliant-green',
    hex: '#008743',
    rgb: [0, 135, 67],
    cmyk: [88, 22, 99, 8],
    pms: null,
    usage: "Accessible green intended for text and UI states where Logo Green is too light.",
    contrast: { onWhite: 4.62, onBlack: 4.55, onFadedWhite: 4.28 },
  },
  {
    category: 'supporting',
    name: 'Dark Blue',
    slug: 'dark-blue',
    hex: '#22254E',
    rgb: [34, 37, 78],
    cmyk: [96, 91, 39, 38],
    pms: "3524C",
    usage: "Primary text, deep surfaces, headers, navigation, and high-contrast brand grounding.",
    contrast: { onWhite: 14.56, onBlack: 1.44, onFadedWhite: 13.49 },
  },
  {
    category: 'supporting',
    name: 'Dark Green',
    slug: 'dark-green',
    hex: '#005027',
    rgb: [0, 80, 39],
    cmyk: [90, 40, 100, 43],
    pms: "3537C",
    usage: "Deep green for text, status, and strong brand accents.",
    contrast: { onWhite: 9.65, onBlack: 2.18, onFadedWhite: 8.94 },
  },
  {
    category: 'supporting',
    name: 'Light Blue',
    slug: 'light-blue',
    hex: '#DCF2FD',
    rgb: [220, 242, 253],
    cmyk: [12, 0, 0, 0],
    pms: "N/A - matches appear too bright to print",
    usage: "Light background tint. Use with dark text only; do not rely on as a print spot color.",
    contrast: { onWhite: 1.16, onBlack: 18.16, onFadedWhite: 1.07 },
  },
  {
    category: 'supporting',
    name: 'Light Green',
    slug: 'light-green',
    hex: '#DFF0E3',
    rgb: [222, 240, 227],
    cmyk: [12, 0, 12, 0],
    pms: "N/A - matches appear too bright to print",
    usage: "Light background tint. Use with dark text only; do not rely on as a print spot color.",
    contrast: { onWhite: 1.19, onBlack: 17.71, onFadedWhite: 1.1 },
  },
  {
    category: 'extended',
    name: 'Red',
    slug: 'red',
    hex: '#F83125',
    rgb: [248, 49, 37],
    cmyk: [0, 93, 94, 0],
    pms: "Bright Red C",
    usage: "Extended palette. Use for warnings/errors when context makes meaning explicit.",
    contrast: { onWhite: 3.85, onBlack: 5.46, onFadedWhite: 3.57 },
  },
  {
    category: 'extended',
    name: 'Orange',
    slug: 'orange',
    hex: '#FF8F00',
    rgb: [255, 143, 0],
    cmyk: [0, 52, 100, 0],
    pms: "2013",
    usage: "Extended palette. Use for highlights and status accents with dark text.",
    contrast: { onWhite: 2.29, onBlack: 9.18, onFadedWhite: 2.12 },
  },
  {
    category: 'extended',
    name: 'Yellow',
    slug: 'yellow',
    hex: '#FFC600',
    rgb: [255, 198, 0],
    cmyk: [0, 22, 100, 0],
    pms: "7548",
    usage: "Extended palette. Use for attention surfaces with dark text.",
    contrast: { onWhite: 1.58, onBlack: 13.33, onFadedWhite: 1.46 },
  },
  {
    category: 'extended',
    name: 'Cyan',
    slug: 'cyan',
    hex: '#009CDE',
    rgb: [0, 156, 222],
    cmyk: [75, 24, 0, 0],
    pms: "2925",
    usage: "Extended palette. Use for secondary informational accents; pair with dark text or use as non-text accent.",
    contrast: { onWhite: 3.08, onBlack: 6.81, onFadedWhite: 2.86 },
  },
  {
    category: 'extended',
    name: 'Purple',
    slug: 'purple',
    hex: '#9F3CC9',
    rgb: [159, 60, 201],
    cmyk: [21, 70, 0, 21],
    pms: "7442",
    usage: "Extended palette. Use for specialty accents where brand blue/green are insufficient.",
    contrast: { onWhite: 5.3, onBlack: 3.96, onFadedWhite: 4.91 },
  },
  {
    category: 'extended',
    name: 'Light Gray',
    slug: 'light-gray',
    hex: '#C6C5C4',
    rgb: [198, 197, 196],
    cmyk: [22, 18, 19, 0],
    pms: "420",
    usage: "Neutral supporting color for borders and subtle dividers. Avoid as body text.",
    contrast: { onWhite: 1.72, onBlack: 12.18, onFadedWhite: 1.6 },
  },
  {
    category: 'extended',
    name: 'Brown',
    slug: 'brown',
    hex: '#8F5201',
    rgb: [143, 82, 1],
    cmyk: [32, 68, 100, 25],
    pms: "1535",
    usage: "Extended palette. Use sparingly as a tertiary accent.",
    contrast: { onWhite: 6.22, onBlack: 3.38, onFadedWhite: 5.76 },
  },
  {
    category: 'extended',
    name: 'Dark Gray',
    slug: 'dark-gray',
    hex: '#636262',
    rgb: [99, 98, 98],
    cmyk: [60, 53, 52, 22],
    pms: "4195",
    usage: "Neutral body/supporting text color when not using Dark Blue. Check contrast for smaller text.",
    contrast: { onWhite: 6.08, onBlack: 3.45, onFadedWhite: 5.63 },
  },
  {
    category: 'extended',
    name: 'Black',
    slug: 'black',
    hex: '#000000',
    rgb: [0, 0, 0],
    cmyk: [100, 100, 100, 100],
    pms: null,
    usage: "Reserved neutral. Prefer Dark Blue for brand voice unless pure black is required.",
    contrast: { onWhite: 21.0, onBlack: 1.0, onFadedWhite: 19.46 },
  }
] as const satisfies readonly AustinBrandColor[];

export type AustinColorSlug = (typeof AUSTIN_COLORS)[number]['slug'];

export const AUSTIN_COLOR_BY_SLUG = Object.fromEntries(
  AUSTIN_COLORS.map((color) => [color.slug, color]),
) as Record<AustinColorSlug, AustinBrandColor>;

export function getAustinColor(slug: AustinColorSlug): AustinBrandColor {
  return AUSTIN_COLOR_BY_SLUG[slug];
}

export function cssVarName(slug: AustinColorSlug): string {
  return `--coa-color-${slug}`;
}
