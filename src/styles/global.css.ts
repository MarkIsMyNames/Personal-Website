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
  background: theme.color.page,
});

globalStyle('body', {
  color: theme.color.text,
  fontFamily: theme.font.body,
  lineHeight: theme.lineHeight.body,
});

// The slow-moving glow behind every page, larger than the screen so its edges never show.
globalStyle('body::before', {
  content: '""',
  position: 'fixed',
  inset: theme.size.glowOverhang,
  zIndex: -1,
  background: theme.gradient.glow,
  animation: `${drift} ${theme.duration.drift} ease-in-out infinite alternate`,
  '@media': { [media.reducedMotion]: { animation: 'none' } },
});

// Safari stops announcing a list as one when its style is `none`, but not when it is empty.
globalStyle('ul', { listStyle: '""' });

globalStyle('a', { color: 'inherit' });

globalStyle(':focus-visible', {
  outline: `${theme.border.focus} solid ${theme.color.accent}`,
  outlineOffset: theme.border.focus,
});
