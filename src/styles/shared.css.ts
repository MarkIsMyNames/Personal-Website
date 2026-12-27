import { style } from '@vanilla-extract/css';
import { theme } from './theme.css';

export const heading: string = style({
  fontSize: theme.fontSize.heading,
});

/** Links and buttons look alike; a pressed one is a chosen filter. */
export const button: string = style({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  gap: theme.space.small,
  minHeight: theme.size.touchTarget,
  paddingInline: theme.space.medium,
  color: theme.color.textDefault,
  background: theme.color.surface,
  border: `${theme.border.thin} solid ${theme.color.controlBorder}`,
  borderRadius: theme.radius.control,
  font: 'inherit',
  fontSize: theme.fontSize.small,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  selectors: {
    '&:hover': { borderColor: theme.color.accent },
    '&[data-pressed]': {
      color: theme.color.accentText,
      background: theme.color.accent,
      borderColor: theme.color.accent,
    },
  },
});
