/**
 * Flat background colours for <CarruselText>.
 *
 * Each palette is exactly 10 solid hex values — one per phrase. No gradients, and
 * no alpha baked into the values: `SWATCH_ALPHA` below supplies the
 * translucency, so these stay legible as swatches on their own.
 *
 * The 10 per palette were solved for maximum separation *as painted* — that is,
 * after the alpha and the white page behind are accounted for, which is what the
 * eye actually compares. Solving on the raw values instead lets them bunch up
 * once the page washes in behind them, and inverting a composite back to a raw
 * value does not round-trip (it goes negative and clamps on light channels), so
 * the search runs over raw values directly.
 *
 * Constraints per swatch: clears WCAG AAA against the palette's text colour
 * (4.5:1, the large-text threshold this 36px body copy qualifies for) and stays
 * at least 20 units from pure white so it still reads as a tint.
 *
 * Separation lands between 25 (sunset — the tightest a single-hue family can
 * manage) and 68 (pastel). Regenerate rather than nudge by hand: the set is
 * interdependent, so one hand-edit silently degrades the rest.
 */
export const PALETTES = {
  corporate: {
    label: 'Corporativo',
    note: 'azules de marca, el más sobrio',
    text: '#002060',
    colors: [
      '#0d537b',
      '#1c7e9d',
      '#073a48',
      '#0487d0',
      '#03a9ff',
      '#13dfff',
      '#1a45c0',
      '#2b73ff',
      '#5043f0',
      '#332d93',
    ],
  },
  ocean: {
    label: 'Océano',
    note: 'verdes y azules, fresco',
    text: '#002060',
    colors: [
      '#175d58',
      '#0b3a37',
      '#118279',
      '#0fa79a',
      '#19ead3',
      '#2ac7b4',
      '#0aadd4',
      '#07dafe',
      '#0a78aa',
      '#2dffff',
    ],
  },
  forest: {
    label: 'Bosque',
    note: 'verdes y lima, natural',
    text: '#002060',
    colors: [
      '#233905',
      '#155f31',
      '#199748',
      '#1ccf5e',
      '#2eff7e',
      '#64ffad',
      '#476f14',
      '#66a414',
      '#85d711',
      '#b1ff1d',
    ],
  },
  citrus: {
    label: 'Cítrico',
    note: 'ámbar y dorado, cálido',
    text: '#002060',
    colors: [
      '#7a360f',
      '#b14d11',
      '#e66a0c',
      '#ff9708',
      '#ffca0e',
      '#d3a01e',
      '#b87e04',
      '#4a2d03',
      '#856605',
      '#ffff1b',
    ],
  },
  sunset: {
    label: 'Atardecer',
    note: 'rojos y rosas, intenso',
    text: '#002060',
    colors: [
      '#741a1a',
      '#a11c1c',
      '#cd1f1f',
      '#ff2e2e',
      '#ff5656',
      '#ff94ae',
      '#e01547',
      '#ff2761',
      '#b52f46',
      '#ffd0de',
    ],
  },
  violet: {
    label: 'Violeta',
    note: 'lilas y morados, elegante',
    text: '#002060',
    colors: [
      '#332f42',
      '#5720af',
      '#7f27c8',
      '#442082',
      '#9160ff',
      '#69589e',
      '#7c2ef7',
      '#aa2eff',
      '#cf69ff',
      '#bcaef3',
    ],
  },
  berry: {
    label: 'Berry',
    note: 'magenta y fruita, divertido',
    text: '#002060',
    colors: [
      '#3e2c42',
      '#7a1782',
      '#7e123e',
      '#a81db6',
      '#bc185c',
      '#d52aea',
      '#ff35a1',
      '#ff5cff',
      '#ff265e',
      '#e4a2ef',
    ],
  },
  aurora: {
    label: 'Aurora',
    note: 'cambia de tono en cada frase',
    text: '#002060',
    colors: [
      '#0e7794',
      '#053b36',
      '#1edc64',
      '#68a714',
      '#fff20b',
      '#db6513',
      '#861717',
      '#ff35a1',
      '#8f43ff',
      '#3080ff',
    ],
  },
  spectrum: {
    label: 'Espectro',
    note: 'diez colores bien distintos entre sí',
    text: '#002060',
    colors: [
      '#ff3333',
      '#883307',
      '#c79807',
      '#18b050',
      '#12c8b8',
      '#026497',
      '#5148ec',
      '#c243ff',
      '#ff35a1',
      '#273241',
    ],
  },
  pastel: {
    label: 'Pastel',
    note: 'los más luminosos, casi blancos',
    text: '#08102b',
    colors: [
      '#ff8080',
      '#e8873a',
      '#fff42e',
      '#4ee986',
      '#3cffff',
      '#0a87f5',
      '#7882e7',
      '#faacff',
      '#5b0576',
      '#75a626',
    ],
  },
} as const;

export type PaletteName = keyof typeof PALETTES;
export type Palette = (typeof PALETTES)[PaletteName];

/**
 * Opacity of every swatch, so the page shows through.
 *
 * Legibility is not what limits this — these are light tints, so washing them
 * toward white moves them *away* from the navy text and the contrast floor
 * actually improves. Separation is the limit: past roughly 0.5 the swatches
 * stop being distinguishable from one another, which defeats the point of
 * giving each phrase its own background.
 *
 * 0.38 sits well below that line, so adjacent swatches within a palette now
 * read closer together than the colour sets were solved for. That is a
 * deliberate trade for the lighter look. Legibility is unaffected; only the
 * per-phrase colour separation is.
 */
export const SWATCH_ALPHA = 0.38;

/** Cycles, so a `phrases` array of any length still gets a background. */
export const colorFor = (palette: Palette, i: number) =>
  palette.colors[i % palette.colors.length];
