import { style } from '@vanilla-extract/css';
import { theme } from './theme.css';

export const heading: string = style({
  fontSize: theme.fontSize.heading,
});

/** Takes the text colour around it, so it works on the page and on the green column. */
export const button: string = style({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  gap: theme.space.small,
  minHeight: theme.size.touchTarget,
  paddingInline: theme.space.medium,
  color: 'inherit',
  background: 'none',
  border: `${theme.border.thin} solid currentColor`,
  borderRadius: theme.radius.standard,
  font: 'inherit',
  fontSize: theme.fontSize.small,
  fontWeight: theme.fontWeight.strong,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  selectors: {
    '&:hover': { textDecoration: 'underline' },
    '&[data-pressed]': { color: theme.color.pageBackground, background: theme.color.textDefault },
  },
});
