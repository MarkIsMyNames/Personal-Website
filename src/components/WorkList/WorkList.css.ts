import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const tools: string = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.space.small,
  marginTop: theme.space.medium,
});

export const searchField: string = style({
  flex: `1 1 ${theme.size.searchField}`,
  display: 'flex',
  alignItems: 'center',
  gap: theme.space.small,
  paddingInline: theme.space.medium,
  color: theme.color.textMuted,
  background: theme.color.surface,
  border: `${theme.border.thin} solid ${theme.color.controlBorder}`,
  borderRadius: theme.radius.control,
  selectors: { '&:focus-within': { borderColor: theme.color.accent } },
});

export const searchInput: string = style({
  flex: 1,
  minWidth: theme.space.none,
  minHeight: theme.size.touchTarget,
  color: theme.color.textDefault,
  background: 'none',
  border: 'none',
  outline: 'none',
  font: 'inherit',
  selectors: { '&::placeholder': { color: theme.color.textMuted, opacity: 1 } },
});

export const groups: string = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.space.small,
});

export const tags: string = style([
  groups,
  {
    flexBasis: theme.size.full,
    '@media': {
      [media.narrow]: {
        flexWrap: 'nowrap',
        // Room for the focus outline, which a scrolling box would cut off.
        margin: `calc(-1 * ${theme.space.tiny})`,
        padding: theme.space.tiny,
        overflowX: 'auto',
        scrollbarWidth: 'none',
      },
    },
  },
]);

export const count: string = style({
  marginBlock: theme.space.small,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.small,
  fontVariantNumeric: 'tabular-nums',
});

export const empty: string = style({
  display: 'grid',
  justifyItems: 'start',
  gap: theme.space.medium,
  paddingBlock: theme.space.large,
});

export const list: string = style({ display: 'grid', gap: theme.space.small });

export const row: string = style({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr) auto',
  alignItems: 'center',
  columnGap: theme.space.medium,
  padding: theme.space.small,
  textDecoration: 'none',
  background: theme.color.surface,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.card,
  selectors: {
    '&:hover': { background: theme.color.surfaceRaised, borderColor: theme.color.accent },
  },
  '@media': { [media.narrow]: { gridTemplateColumns: 'auto minmax(0, 1fr)' } },
});

export const thumbnail: string = style({
  width: theme.size.thumbnailWidth,
  height: theme.size.thumbnailHeight,
  background: theme.color.surfaceRaised,
  borderRadius: theme.radius.control,
  objectFit: 'cover',
  selectors: { '&[data-logo]': { objectFit: 'contain' } },
  '@media': { [media.narrow]: { gridRow: 'span 2' } },
});

export const title: string = style({
  fontSize: theme.fontSize.rowTitle,
});

export const role: string = style({ color: theme.color.textMuted, fontSize: theme.fontSize.small });

export const rowTags: string = style({
  maxWidth: theme.size.rowTags,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.tiny,
  textAlign: 'end',
  '@media': { [media.narrow]: { textAlign: 'start' } },
});
