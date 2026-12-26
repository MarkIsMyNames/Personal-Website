import { keyframes, style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

const zoomIn: string = keyframes({
  from: { opacity: 0, transform: 'scale(0.8)' },
  to: { opacity: 1, transform: 'none' },
});

export const overlay: string = style({
  position: 'fixed',
  inset: theme.space.none,
  zIndex: theme.zIndex.modal,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: theme.color.overlay,
  touchAction: 'none',
});

export const image: string = style({
  width: theme.size.modalImageWidth,
  height: theme.size.modalImageHeight,
  objectFit: 'contain',
  animation: `${zoomIn} ${theme.duration.normal} ease`,
});

const button: string = style({
  position: 'absolute',
  zIndex: 1,
  color: theme.color.textDefault,
  background: theme.color.cardBackground,
  border: `${theme.border.standard} solid ${theme.color.border}`,
  borderRadius: theme.radius.circle,
  cursor: 'pointer',
  transitionProperty: 'transform',
  transitionDuration: theme.duration.normal,
  selectors: { '&:hover': { background: theme.color.accent, borderColor: theme.color.accent } },
});

export const close: string = style([
  button,
  {
    top: theme.space.relaxed,
    right: theme.space.relaxed,
    width: theme.size.closeButton,
    height: theme.size.closeButton,
    fontSize: theme.fontSize.subheading,
    selectors: { '&:hover': { transform: 'rotate(90deg)' } },
    '@media': {
      [media.mobile]: {
        top: theme.space.standard,
        right: theme.space.standard,
        width: theme.size.closeButtonMobile,
        height: theme.size.closeButtonMobile,
        fontSize: theme.fontSize.lead,
      },
    },
  },
]);

const arrow: string = style([
  button,
  {
    insetBlock: theme.space.none,
    marginBlock: 'auto',
    width: theme.size.arrowButton,
    height: theme.size.arrowButton,
    paddingBottom: theme.space.micro,
    fontFamily: theme.font.symbol,
    fontSize: theme.fontSize.sectionTitle,
    fontWeight: theme.fontWeight.light,
    selectors: { '&:hover': { transform: 'scale(1.1)' } },
    '@media': {
      [media.mobile]: {
        width: theme.size.arrowButtonMobile,
        height: theme.size.arrowButtonMobile,
        paddingBottom: theme.space.hairline,
        fontSize: theme.fontSize.pageHeading,
      },
    },
  },
]);

export const previous: string = style([
  arrow,
  { left: theme.space.relaxed, '@media': { [media.mobile]: { left: theme.space.standard } } },
]);

export const next: string = style([
  arrow,
  { right: theme.space.relaxed, '@media': { [media.mobile]: { right: theme.space.standard } } },
]);
