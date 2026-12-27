import { style } from '@vanilla-extract/css';
import { theme } from './theme.css';
import { media } from './tokens';

export const gradientText: string = style({
  background: theme.gradient.accent,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
});

export const sectionTitle: string = style([
  gradientText,
  {
    width: 'fit-content',
    margin: `${theme.space.none} auto ${theme.space.relaxed}`,
    fontSize: theme.fontSize.sectionTitle,
    fontWeight: theme.fontWeight.bold,
    textAlign: 'center',
    '@media': {
      [media.tablet]: { fontSize: theme.fontSize.pageHeading },
      [media.mobile]: {
        fontSize: theme.fontSize.cardHeading,
        marginBottom: theme.space.comfortable,
      },
    },
  },
]);
