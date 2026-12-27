/** The only file allowed raw values; names say purpose, not appearance, so palettes can change. */
type Scale<Name extends string> = Readonly<Record<Name, string>>;

export type Tokens = Readonly<{
  color: Scale<
    | 'pageBackground'
    | 'sectionBackground'
    | 'cardBackground'
    | 'navBackground'
    | 'overlay'
    | 'textDefault'
    | 'textMuted'
    | 'accent'
    | 'border'
  >;
  gradient: Scale<'accent'>;
  shadow: Scale<'small' | 'large'>;
  font: Scale<'body' | 'symbol'>;
  fontSize: Scale<
    | 'profileName'
    | 'sectionTitle'
    | 'pageHeading'
    | 'cardHeading'
    | 'subheading'
    | 'cardTitle'
    | 'lead'
    | 'navLink'
    | 'bodyLarge'
    | 'body'
    | 'bodySmall'
    | 'caption'
    | 'tag'
  >;
  fontWeight: Scale<'light' | 'medium' | 'semiBold' | 'bold'>;
  lineHeight: Scale<'tight' | 'normal' | 'relaxed'>;
  space: Scale<
    | 'none'
    | 'hairline'
    | 'micro'
    | 'compact'
    | 'tight'
    | 'standard'
    | 'navLinksMobile'
    | 'comfortable'
    | 'navLinksTablet'
    | 'relaxed'
    | 'wide'
    | 'spacious'
    | 'sectionLarge'
    | 'section'
    | 'navOffset'
    | 'bulletLift'
  >;
  size: Scale<
    | 'full'
    | 'screenHeight'
    | 'appMax'
    | 'navMax'
    | 'skillsMax'
    | 'bioMax'
    | 'contactMax'
    | 'contactMaxMobile'
    | 'profileImage'
    | 'profileImageTablet'
    | 'profileImageMobile'
    | 'navProfileImage'
    | 'modalImageWidth'
    | 'modalImageHeight'
    | 'closeButton'
    | 'closeButtonMobile'
    | 'arrowButton'
    | 'arrowButtonMobile'
    | 'navUnderline'
    | 'projectImage'
    | 'projectImageTablet'
    | 'projectImageMobile'
    | 'projectImageMax'
    | 'projectImageMaxTablet'
    | 'projectImageMaxMobile'
    | 'skillIcon'
    | 'contactIcon'
  >;
  radius: Scale<'circle' | 'card' | 'control' | 'image' | 'pill'>;
  border: Scale<'thin' | 'standard' | 'thick'>;
  duration: Scale<'fast' | 'normal' | 'none'>;
  opacity: Scale<'hover'>;
  blur: Scale<'nav'>;
  colorScheme: Scale<'page'>;
  zIndex: Scale<'nav' | 'modal'>;
}>;

export const tokens: Tokens = {
  color: {
    pageBackground: '#0a0e27',
    sectionBackground: '#151934',
    cardBackground: '#1a1f3a',
    navBackground: '#0a0e27f0',
    overlay: 'rgba(0, 0, 0, 0.9)',
    textDefault: '#e4e6eb',
    textMuted: '#b0b3b8',
    accent: '#00d9ff',
    border: '#2a2f4a',
  },
  gradient: { accent: 'linear-gradient(90deg, #00d9ff 0%, #4895ef 50%, #9d4edd 100%)' },
  shadow: { small: '0 4px 6px rgba(0, 0, 0, 0.3)', large: '0 10px 40px rgba(0, 0, 0, 0.4)' },
  font: {
    body: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
    symbol: 'Arial, sans-serif',
  },
  fontSize: {
    profileName: '3rem',
    sectionTitle: '2.5rem',
    pageHeading: '2rem',
    cardHeading: '1.75rem',
    subheading: '1.5rem',
    cardTitle: '1.35rem',
    lead: '1.25rem',
    navLink: '1.15rem',
    bodyLarge: '1.125rem',
    body: '1rem',
    bodySmall: '0.9rem',
    caption: '0.875rem',
    tag: '0.8rem',
  },
  fontWeight: { light: '300', medium: '500', semiBold: '600', bold: '700' },
  lineHeight: { tight: '1.6', normal: '1.7', relaxed: '1.8' },
  space: {
    none: '0',
    hairline: '0.25rem',
    micro: '0.3rem',
    compact: '0.5rem',
    tight: '0.75rem',
    standard: '1rem',
    navLinksMobile: '1.25rem',
    comfortable: '1.5rem',
    navLinksTablet: '1.75rem',
    relaxed: '2rem',
    wide: '2.5rem',
    spacious: '3rem',
    sectionLarge: '3.5rem',
    section: '4rem',
    navOffset: '5rem',
    bulletLift: '-0.35rem',
  },
  size: {
    full: '100%',
    screenHeight: '100vh',
    appMax: '1240px',
    navMax: '1400px',
    skillsMax: '1000px',
    bioMax: '800px',
    contactMax: '350px',
    contactMaxMobile: '300px',
    profileImage: '300px',
    profileImageTablet: '200px',
    profileImageMobile: '150px',
    navProfileImage: '2.5rem',
    modalImageWidth: '75vw',
    modalImageHeight: '75vh',
    closeButton: '3rem',
    closeButtonMobile: '2.5rem',
    arrowButton: '3.5rem',
    arrowButtonMobile: '3rem',
    navUnderline: '2px',
    projectImage: '300px',
    projectImageTablet: '250px',
    projectImageMobile: '200px',
    projectImageMax: '400px',
    projectImageMaxTablet: '80vw',
    projectImageMaxMobile: '85vw',
    skillIcon: '50px',
    contactIcon: '24px',
  },
  radius: { circle: '50%', card: '16px', control: '12px', image: '8px', pill: '20px' },
  border: { thin: '1px', standard: '2px', thick: '4px' },
  duration: { fast: '200ms', normal: '300ms', none: '0.01ms' },
  opacity: { hover: '0.9' },
  blur: { nav: 'blur(12px)' },
  colorScheme: { page: 'dark' },
  zIndex: { nav: '100', modal: '1000' },
};

/** Media queries cannot read CSS variables, so these stay outside the theme. */
export const media: Scale<'tablet' | 'mobile' | 'canHover' | 'reducedMotion'> = {
  tablet: '(max-width: 768px)',
  mobile: '(max-width: 480px)',
  canHover: '(hover: hover)',
  reducedMotion: '(prefers-reduced-motion: reduce)',
};
