import { style } from '@vanilla-extract/css';
import { button } from '../../styles/shared.css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const layout: string = style({
  display: 'grid',
  // The column's colour reaches the left edge while both columns stay centred on wide screens.
  gridTemplateColumns: `minmax(${theme.size.profile}, calc(50vw - ${theme.size.page} / 2 + ${theme.size.profile})) minmax(0, 1fr)`,
  alignItems: 'start',
  minHeight: theme.size.screenHeight,
  '@media': {
    [media.narrow]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      alignContent: 'start',
    },
  },
});

export const main: string = style({
  maxWidth: `calc(${theme.size.page} - ${theme.size.profile})`,
  padding: theme.space.huge,
  '@media': { [media.narrow]: { padding: theme.space.medium } },
});

/** Above the page until a keyboard reaches it. */
export const skipLink: string = style([
  button,
  {
    position: 'fixed',
    top: theme.space.small,
    left: theme.space.small,
    zIndex: theme.zIndex.overlay,
    color: theme.color.accentText,
    background: theme.color.accent,
    selectors: { '&:not(:focus)': { transform: 'translateY(-200%)' } },
  },
]);
