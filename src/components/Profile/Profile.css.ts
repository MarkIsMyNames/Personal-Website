import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

/** On an entry's page a narrow screen keeps only the introduction. */
const ON_NARROW_ENTRY: string = '[data-entry] &';

export const profile: string = style({
  position: 'sticky',
  top: theme.space.none,
  display: 'grid',
  gap: theme.space.large,
  maxHeight: theme.size.screenHeight,
  // Room for the focus outline, which a scrolling box would cut off.
  marginInline: `calc(-1 * ${theme.space.small})`,
  padding: `${theme.space.huge} ${theme.space.small}`,
  overflowY: 'auto',
  scrollbarWidth: 'thin',
  scrollbarColor: `${theme.color.border} transparent`,
  '@media': { [media.narrow]: { display: 'contents' } },
});

export const introduction: string = style({
  display: 'grid',
  justifyItems: 'start',
  gap: theme.space.tiny,
  '@media': {
    [media.narrow]: {
      gridTemplateColumns: 'auto 1fr',
      columnGap: theme.space.medium,
      paddingTop: theme.space.large,
    },
  },
});

export const photo: string = style({
  width: theme.size.photo,
  height: theme.size.photo,
  marginBottom: theme.space.small,
  borderRadius: theme.radius.round,
  objectFit: 'cover',
  '@media': {
    [media.narrow]: {
      gridRow: 'span 2',
      width: theme.size.photoNarrow,
      height: theme.size.photoNarrow,
      marginBottom: theme.space.none,
    },
  },
});

export const name: string = style({
  fontSize: theme.fontSize.name,
  lineHeight: theme.lineHeight.heading,
  '@media': { [media.narrow]: { alignSelf: 'end', fontSize: theme.fontSize.heading } },
});

export const title: string = style({
  color: theme.color.accent,
  fontWeight: theme.fontWeight.strong,
});

export const about: string = style({
  display: 'grid',
  gap: theme.space.small,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.small,
  '@media': { [media.narrow]: { selectors: { [ON_NARROW_ENTRY]: { display: 'none' } } } },
});

export const links: string = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.space.small,
  marginTop: theme.space.tiny,
});

export const skills: string = style({
  '@media': {
    [media.narrow]: {
      order: 1,
      paddingBottom: theme.space.huge,
      selectors: { [ON_NARROW_ENTRY]: { display: 'none' } },
    },
  },
});

export const skillsHeading: string = style({
  marginBottom: theme.space.small,
  fontSize: theme.fontSize.body,
});

export const skillList: string = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${theme.space.tiny} ${theme.space.medium}`,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.tiny,
});

export const skill: string = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.space.tiny,
});
