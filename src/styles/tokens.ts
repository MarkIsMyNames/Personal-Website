/** The only file allowed raw values; names say purpose, not appearance, so palettes can change. */
type Scale<Name extends string> = Readonly<Record<Name, string>>;

export type Tokens = Readonly<{
  color: Scale<
    | 'pageBackground'
    | 'surface'
    | 'surfaceRaised'
    | 'border'
    | 'controlBorder'
    | 'textDefault'
    | 'textMuted'
    | 'accent'
    | 'accentText'
    | 'focusRing'
  >;
  gradient: Scale<'glow'>;
  font: Scale<'body'>;
  fontSize: Scale<'name' | 'heading' | 'rowTitle' | 'body' | 'small' | 'tiny'>;
  fontWeight: Scale<'strong'>;
  lineHeight: Scale<'heading' | 'body'>;
  space: Scale<'none' | 'tiny' | 'small' | 'medium' | 'large' | 'huge'>;
  size: Scale<
    | 'full'
    | 'screenHeight'
    | 'page'
    | 'profile'
    | 'article'
    | 'readingMax'
    | 'photo'
    | 'photoNarrow'
    | 'touchTarget'
    | 'searchField'
    | 'thumbnailWidth'
    | 'thumbnailHeight'
    | 'rowTags'
    | 'imageColumn'
    | 'imageHeight'
    | 'glowOverhang'
  >;
  radius: Scale<'round' | 'card' | 'control'>;
  border: Scale<'thin' | 'focus'>;
  duration: Scale<'drift'>;
  colorScheme: Scale<'page'>;
  imagePosition: Scale<'faces'>;
  zIndex: Scale<'behind' | 'overlay'>;
}>;

export const tokens: Tokens = {
  color: {
    pageBackground: '#0a0e27',
    surface: '#151934b3',
    surfaceRaised: '#1d2344',
    border: '#323960',
    controlBorder: '#6b75ab',
    textDefault: '#e4e6eb',
    textMuted: '#b3b8cc',
    accent: '#00d9ff',
    accentText: '#0a0e27',
    focusRing: '#00d9ff',
  },
  gradient: {
    glow: 'radial-gradient(38% 34% at 24% 28%, #0b4a6e99, transparent), radial-gradient(34% 38% at 78% 68%, #47217a99, transparent)',
  },
  font: {
    body: '"Inter Variable", system-ui, sans-serif',
  },
  fontSize: {
    name: '2rem',
    heading: '1.5rem',
    rowTitle: '1.05rem',
    body: '1rem',
    small: '0.95rem',
    tiny: '0.875rem',
  },
  fontWeight: { strong: '600' },
  lineHeight: { heading: '1.25', body: '1.55' },
  space: {
    none: '0',
    tiny: '0.25rem',
    small: '0.5rem',
    medium: '1rem',
    large: '1.5rem',
    huge: '2rem',
  },
  size: {
    full: '100%',
    screenHeight: '100vh',
    page: '1200px',
    profile: '290px',
    article: '760px',
    readingMax: '40rem',
    photo: '112px',
    photoNarrow: '72px',
    touchTarget: '44px',
    searchField: '16rem',
    thumbnailWidth: '96px',
    thumbnailHeight: '56px',
    rowTags: '15rem',
    imageColumn: '200px',
    imageHeight: '240px',
    glowOverhang: '-20%',
  },
  radius: { round: '50%', card: '14px', control: '10px' },
  border: { thin: '1px', focus: '2px' },
  duration: { drift: '40s' },
  colorScheme: { page: 'dark' },
  imagePosition: { faces: 'center 25%' },
  zIndex: { behind: '-1', overlay: '1' },
};

/** Media queries cannot read CSS variables, so these stay outside the theme. */
export const media: Scale<'narrow' | 'reducedMotion'> = {
  narrow: '(max-width: 860px)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};
