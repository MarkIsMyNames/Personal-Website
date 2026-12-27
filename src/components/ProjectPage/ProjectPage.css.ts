import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';

export const article: string = style({
  display: 'grid',
  justifyItems: 'start',
  gap: theme.space.large,
  maxWidth: theme.size.article,
});

export const role: string = style({
  color: theme.color.highlight,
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
  background: theme.color.surfaceRaised,
  border: 'none',
  borderRadius: theme.radius.standard,
  cursor: 'zoom-in',
});

export const image: string = style({
  display: 'block',
  width: theme.size.full,
  height: theme.size.imageHeight,
  objectFit: 'cover',
  // Faces are above the middle of most photos.
  objectPosition: theme.imagePosition.faces,
  selectors: {
    '&[data-logo]': { padding: theme.space.large, objectFit: 'contain', objectPosition: 'center' },
  },
});

export const description: string = style({ maxWidth: theme.size.readingMax });

export const highlights: string = style({
  display: 'grid',
  gap: theme.space.small,
  maxWidth: theme.size.readingMax,
  paddingLeft: theme.space.large,
  listStyle: 'disc',
});

export const tags: string = style({ color: theme.color.textMuted, fontSize: theme.fontSize.small });
