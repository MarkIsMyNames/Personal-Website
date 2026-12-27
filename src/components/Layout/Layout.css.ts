import { style } from '@vanilla-extract/css';
import { button } from '../../styles/shared.css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const layout: string = style({
  display: 'grid',
  gridTemplateColumns: `${theme.size.profile} minmax(0, 1fr)`,
  alignItems: 'start',
  gap: theme.space.huge,
  maxWidth: theme.size.page,
  marginInline: 'auto',
  paddingInline: theme.space.large,
  '@media': {
    [media.narrow]: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: theme.space.medium,
      paddingInline: theme.space.medium,
    },
  },
});

export const main: string = style({
  paddingBlock: theme.space.huge,
  '@media': { [media.narrow]: { paddingBlock: theme.space.medium } },
});

/** Above the page until a keyboard reaches it. */
export const skipLink: string = style([
  button,
  {
    position: 'fixed',
    top: theme.space.small,
    left: theme.space.small,
    zIndex: theme.zIndex.overlay,
    background: theme.color.surfaceRaised,
    selectors: { '&:not(:focus)': { transform: 'translateY(-200%)' } },
  },
]);
