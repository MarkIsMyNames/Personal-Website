import { globalStyle } from '@vanilla-extract/css';
import { theme } from './theme.css';

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: theme.space.none,
  padding: theme.space.none,
});

globalStyle('html', {
  colorScheme: 'light dark',
  scrollbarColor: `${theme.color.controlBorder} ${theme.color.pageBackground}`,
  background: theme.color.pageBackground,
});

globalStyle('body', {
  color: theme.color.textDefault,
  fontFamily: theme.font.body,
  lineHeight: theme.lineHeight.body,
  caretColor: theme.color.highlight,
});

globalStyle('::selection', {
  color: theme.color.pageBackground,
  background: theme.color.highlight,
});

globalStyle('h1, h2, h3', { lineHeight: theme.lineHeight.heading, textWrap: 'balance' });

globalStyle('p, li', { textWrap: 'pretty' });

// Safari stops announcing a list as one when its style is `none`, but not when it is empty.
globalStyle('ul', { listStyle: '""' });

globalStyle('a', { color: 'inherit' });

globalStyle('a, button, input', { touchAction: 'manipulation' });

globalStyle(':focus-visible', {
  outline: `${theme.border.focus} solid ${theme.color.highlight}`,
  outlineOffset: theme.border.focus,
});
