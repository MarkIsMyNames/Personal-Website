import { style } from '@vanilla-extract/css';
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
