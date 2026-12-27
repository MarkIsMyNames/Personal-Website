/** The only file allowed raw values; names say purpose, not appearance, so palettes can change. */
type Scale<Name extends string> = Readonly<Record<Name, string>>;

export type Tokens = Readonly<{
  color: Scale<
    | 'pageBackground'
    | 'surfaceRaised'
    | 'border'
    | 'controlBorder'
    | 'textDefault'
    | 'textMuted'
    | 'accent'
    | 'accentText'
    | 'accentTextMuted'
    | 'highlight'
  >;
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
  >;
  radius: Scale<'standard'>;
  border: Scale<'thin' | 'focus'>;
  imagePosition: Scale<'faces'>;
  zIndex: Scale<'overlay'>;
}>;

export const tokens: Tokens = {
  // light-dark() holds a colour for each mode, so one theme covers both.
  color: {
    pageBackground: 'light-dark(#ffffff, #171b19)',
    surfaceRaised: 'light-dark(#edf3f0, #242a27)',
    border: 'light-dark(#d3dcd8, #343c38)',
    controlBorder: 'light-dark(#6f7d77, #7d8a84)',
    textDefault: 'light-dark(#16201c, #eceeec)',
    textMuted: 'light-dark(#4c5852, #b0b9b4)',
    accent: '#0f4d39',
    accentText: '#ffffff',
    accentTextMuted: '#cfe0d8',
    highlight: 'light-dark(#0f5c43, #9ccfb8)',
  },
  font: {
    body: '"Schibsted Grotesk Variable", system-ui, sans-serif',
  },
  fontSize: {
    name: '2.25rem',
    heading: '1.75rem',
    rowTitle: '1.2rem',
    body: '1rem',
    small: '0.95rem',
    tiny: '0.875rem',
  },
  fontWeight: { strong: '700' },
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
    profile: '384px',
    article: '800px',
    readingMax: '40rem',
    photo: '120px',
    photoNarrow: '72px',
    touchTarget: '44px',
    searchField: '16rem',
    thumbnailWidth: '120px',
    thumbnailHeight: '68px',
    rowTags: '15rem',
    imageColumn: '200px',
    imageHeight: '240px',
  },
  radius: { standard: '4px' },
  border: { thin: '1px', focus: '2px' },
  imagePosition: { faces: 'center 25%' },
  zIndex: { overlay: '1' },
};

/** Media queries cannot read CSS variables, so these stay outside the theme. */
export const media: Scale<'narrow'> = {
  narrow: '(max-width: 1000px)',
};

/**
 * Outside the theme because the build adapts light-dark() for older browsers only where it can
 * read these values, not through a CSS variable.
 */
export const colorSchemes: Scale<'device' | 'light' | 'dark'> = {
  device: 'light dark',
  light: 'light',
  dark: 'dark',
};
