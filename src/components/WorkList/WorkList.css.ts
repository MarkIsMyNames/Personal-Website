import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const list: string = style({ marginTop: theme.space.medium });

export const row: string = style({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr) auto',
  alignItems: 'center',
  columnGap: theme.space.large,
  paddingBlock: theme.space.small,
  textDecoration: 'none',
  borderTop: `${theme.border.thin} solid ${theme.color.border}`,
  '@media': {
    [media.narrow]: {
      gridTemplateColumns: 'auto minmax(0, 1fr)',
      columnGap: theme.space.medium,
    },
  },
});

export const thumbnail: string = style({
  width: theme.size.thumbnailWidth,
  height: theme.size.thumbnailHeight,
  background: theme.color.surfaceRaised,
  borderRadius: theme.radius.standard,
  objectFit: 'cover',
  selectors: { '&[data-logo]': { objectFit: 'contain' } },
  '@media': { [media.narrow]: { gridRow: 'span 2' } },
});

export const title: string = style({
  fontSize: theme.fontSize.rowTitle,
  selectors: { [`${row}:hover &`]: { color: theme.color.highlight, textDecoration: 'underline' } },
});

export const role: string = style({ color: theme.color.textMuted, fontSize: theme.fontSize.small });

export const rowTags: string = style({
  maxWidth: theme.size.rowTags,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.tiny,
  textAlign: 'end',
  '@media': { [media.narrow]: { maxWidth: 'none', textAlign: 'start' } },
});
