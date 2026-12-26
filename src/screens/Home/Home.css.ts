import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const main: string = style({
  minHeight: theme.size.screenHeight,
  maxWidth: theme.size.appMax,
  marginInline: 'auto',
  padding: `${theme.space.spacious} ${theme.space.standard} ${theme.space.relaxed}`,
  '@media': {
    [media.mobile]: {
      padding: `${theme.space.navOffset} ${theme.space.standard} ${theme.space.standard}`,
    },
  },
});
