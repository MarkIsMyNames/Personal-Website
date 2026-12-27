import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';

export const article: string = style({
  display: 'grid',
  justifyItems: 'start',
  gap: theme.space.large,
  maxWidth: theme.size.article,
});

export const role: string = style({
  color: theme.color.accent,
  fontWeight: theme.fontWeight.strong,
});

export const images: string = style({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(${theme.size.imageColumn}, 1fr))`,
  gap: theme.space.small,
  width: theme.size.full,
});

export const imageButton: string = style({
  overflow: 'hidden',
  background: theme.color.panel,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.card,
  cursor: 'zoom-in',
  selectors: { '&:hover': { borderColor: theme.color.accent } },
});

export const image: string = style({
  display: 'block',
  width: theme.size.full,
  height: theme.size.imageHeight,
  objectFit: 'cover',
  // Faces are above the middle of most photos.
  objectPosition: 'center 25%',
  selectors: {
    '&[data-logo]': { padding: theme.space.large, objectFit: 'contain', objectPosition: 'center' },
  },
});

export const highlights: string = style({ display: 'grid', gap: theme.space.small });

export const highlight: string = style({
  display: 'flex',
  gap: theme.space.small,
  selectors: { '&::before': { content: '"▹" / ""', color: theme.color.accent } },
});

export const tags: string = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.space.small,
});

export const tag: string = style({
  padding: `${theme.space.tiny} ${theme.space.small}`,
  color: theme.color.textMuted,
  background: theme.color.panel,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.control,
  fontSize: theme.fontSize.tiny,
});
