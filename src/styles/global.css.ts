import { globalStyle } from '@vanilla-extract/css';
import { theme } from './theme.css';
import { media } from './tokens';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: theme.space.none,
  padding: theme.space.none,
});

globalStyle('html', {
  colorScheme: theme.colorScheme.page,
  background: theme.color.pageBackground,
  scrollBehavior: 'smooth',
});

globalStyle('body', {
  background: theme.color.pageBackground,
  color: theme.color.textDefault,
  fontFamily: theme.font.body,
  WebkitFontSmoothing: 'antialiased',
  MozOsxFontSmoothing: 'grayscale',
  lineHeight: theme.lineHeight.tight,
});

// Safari stops announcing a list as one when its style is `none`, but not when it is empty.
globalStyle('ul', { listStyle: '""' });

globalStyle('a, button', { color: 'inherit' });

globalStyle(':focus-visible', {
  outline: `${theme.border.standard} solid ${theme.color.accent}`,
  outlineOffset: theme.border.standard,
});

globalStyle('html, *, *::before, *::after', {
  '@media': {
    [media.reducedMotion]: {
      animationDuration: theme.duration.none,
      transitionDuration: theme.duration.none,
      scrollBehavior: 'auto',
    },
  },
});
