import { globalStyle, keyframes } from '@vanilla-extract/css';
import { theme } from './theme.css';
import { media } from './tokens';

const drift: string = keyframes({ to: { transform: 'translate(6%, -5%) rotate(6deg)' } });

globalStyle('*, *::before, *::after', {
  boxSizing: 'border-box',
  margin: theme.space.none,
  padding: theme.space.none,
});

globalStyle('html', {
  colorScheme: theme.colorScheme.page,
  scrollbarColor: `${theme.color.controlBorder} ${theme.color.pageBackground}`,
  background: theme.color.pageBackground,
});

globalStyle('body', {
  color: theme.color.textDefault,
  fontFamily: theme.font.body,
  lineHeight: theme.lineHeight.body,
  caretColor: theme.color.accent,
});

globalStyle('::selection', { color: theme.color.accentText, background: theme.color.accent });

globalStyle('h1, h2, h3', { lineHeight: theme.lineHeight.heading, textWrap: 'balance' });

globalStyle('p, li', { textWrap: 'pretty' });

// The slow-moving glow behind every page, larger than the screen so its edges never show.
globalStyle('body::before', {
  content: '""',
  position: 'fixed',
  inset: theme.size.glowOverhang,
  zIndex: theme.zIndex.behind,
  background: theme.gradient.glow,
  animation: `${drift} ${theme.duration.drift} ease-in-out infinite alternate`,
  '@media': { [media.reducedMotion]: { animation: 'none' } },
});

// Safari stops announcing a list as one when its style is `none`, but not when it is empty.
globalStyle('ul', { listStyle: '""' });

globalStyle('a', { color: 'inherit' });

globalStyle('a, button, input', { touchAction: 'manipulation' });

globalStyle(':focus-visible', {
  outline: `${theme.border.focus} solid ${theme.color.focusRing}`,
  outlineOffset: theme.border.focus,
});
