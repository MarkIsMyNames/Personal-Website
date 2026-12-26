import { style } from '@vanilla-extract/css';
import { gradientText } from '../../styles/shared.css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const nav: string = style({
  position: 'fixed',
  top: theme.space.none,
  zIndex: theme.zIndex.nav,
  width: theme.size.full,
  padding: `${theme.space.standard} ${theme.space.relaxed}`,
  background: theme.color.navBackground,
  backdropFilter: theme.blur.nav,
  borderBottom: `${theme.border.standard} solid ${theme.color.border}`,
  boxShadow: theme.shadow.small,
  transitionProperty: 'transform',
  transitionDuration: theme.duration.normal,
  transitionTimingFunction: 'ease-in-out',
  selectors: { '&[data-hidden]:not(:has(:focus-visible))': { transform: 'translateY(-100%)' } },
  '@media': {
    [media.mobile]: { padding: `${theme.space.standard} ${theme.space.comfortable}` },
  },
});

export const container: string = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  maxWidth: theme.size.navMax,
  marginInline: 'auto',
  paddingInline: theme.space.relaxed,
  '@media': {
    [media.mobile]: { justifyContent: 'center', paddingInline: theme.space.standard },
  },
});

export const brand: string = style({
  display: 'flex',
  alignItems: 'center',
  gap: theme.space.tight,
  textDecoration: 'none',
  transitionProperty: 'transform',
  transitionDuration: theme.duration.fast,
  selectors: { '&:hover': { transform: 'scale(1.05)' } },
  '@media': { [media.mobile]: { display: 'none' } },
});

export const brandPhoto: string = style({
  width: theme.size.navProfileImage,
  height: theme.size.navProfileImage,
  border: `${theme.border.standard} solid ${theme.color.accent}`,
  borderRadius: theme.radius.circle,
  objectFit: 'cover',
});

export const brandName: string = style([
  gradientText,
  { fontSize: theme.fontSize.cardHeading, fontWeight: theme.fontWeight.bold },
]);

export const links: string = style({
  display: 'flex',
  alignItems: 'center',
  gap: theme.space.wide,
  paddingRight: theme.space.standard,
  '@media': {
    [media.tablet]: { gap: theme.space.navLinksTablet, paddingRight: theme.space.compact },
    [media.mobile]: { gap: theme.space.navLinksMobile, paddingRight: theme.space.none },
  },
});

export const link: string = style({
  position: 'relative',
  display: 'inline-block',
  paddingBlock: theme.space.hairline,
  color: theme.color.textDefault,
  fontSize: theme.fontSize.navLink,
  fontWeight: theme.fontWeight.semiBold,
  textDecoration: 'none',
  selectors: {
    '&:hover': { color: theme.color.accent },
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: `calc(-1 * ${theme.size.navUnderline})`,
      left: theme.space.none,
      width: theme.size.full,
      height: theme.size.navUnderline,
      background: theme.gradient.accent,
      transform: 'scaleX(0)',
      transformOrigin: 'left',
      transitionProperty: 'transform',
      transitionDuration: theme.duration.normal,
    },
    '&:hover::after': { transform: 'none' },
  },
  '@media': { [media.mobile]: { fontSize: theme.fontSize.body } },
});
