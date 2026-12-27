import { globalStyle, style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

/** On an entry's page a narrow screen keeps only the introduction. */
const ON_NARROW_ENTRY: string = '[data-entry] &';

/** As tall as the page, while the profile inside it stays on the screen. */
export const column: string = style({
  alignSelf: 'stretch',
  color: theme.color.accentText,
  background: theme.color.accent,
  '@media': { [media.narrow]: { display: 'contents' } },
});

export const profile: string = style({
  position: 'sticky',
  top: theme.space.none,
  display: 'grid',
  gridTemplateColumns: `calc(${theme.size.profile} - 2 * ${theme.space.huge})`,
  justifyContent: 'end',
  alignContent: 'start',
  gap: theme.space.medium,
  maxHeight: theme.size.screenHeight,
  paddingInline: theme.space.huge,
  paddingBlock: theme.space.large,
  overflowY: 'auto',
  scrollbarWidth: 'thin',
  scrollbarColor: `${theme.color.accentTextMuted} transparent`,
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
      padding: theme.space.medium,
      background: theme.color.accent,
    },
  },
});

export const photo: string = style({
  width: theme.size.photo,
  height: theme.size.photo,
  marginBottom: theme.space.small,
  borderRadius: theme.radius.standard,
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
  '@media': { [media.narrow]: { alignSelf: 'end', fontSize: theme.fontSize.heading } },
});

export const title: string = style({
  fontWeight: theme.fontWeight.strong,
});

export const about: string = style({
  display: 'grid',
  gap: theme.space.small,
  fontSize: theme.fontSize.small,
  '@media': {
    [media.narrow]: {
      padding: `${theme.space.none} ${theme.space.medium} ${theme.space.large}`,
      background: theme.color.accent,
      selectors: { [ON_NARROW_ENTRY]: { display: 'none' } },
    },
  },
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
      padding: theme.space.medium,
      color: theme.color.textDefault,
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
  fontSize: theme.fontSize.tiny,
});

export const skill: string = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.space.tiny,
});

globalStyle(`${profile} :focus-visible`, {
  outlineColor: theme.color.accentText,
});
