import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const section: string = style({ paddingBottom: theme.space.relaxed });

export const list: string = style({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.space.spacious,
});

export const card: string = style({
  background: theme.color.sectionBackground,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.card,
  boxShadow: theme.shadow.large,
});

export const images: string = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.space.standard,
  padding: theme.space.relaxed,
  overflowX: 'auto',
  background: theme.color.cardBackground,
  selectors: { '&[data-single]': { paddingBlock: theme.space.spacious } },
  '@media': {
    [media.tablet]: {
      justifyContent: 'flex-start',
      scrollSnapType: 'x mandatory',
      scrollbarWidth: 'none',
      selectors: {
        '&, &[data-single]': { padding: `${theme.space.comfortable} ${theme.space.standard}` },
      },
    },
  },
});

export const imageButton: string = style({
  display: 'flex',
  background: 'none',
  border: 'none',
  borderRadius: theme.radius.image,
  cursor: 'pointer',
  WebkitTapHighlightColor: 'transparent',
  transitionProperty: 'transform, opacity',
  transitionDuration: theme.duration.normal,
  '@media': {
    [media.canHover]: {
      selectors: { '&:hover': { opacity: theme.opacity.hover, transform: 'scale(1.05)' } },
    },
  },
});

export const image: string = style({
  height: theme.size.projectImage,
  maxWidth: theme.size.projectImageMax,
  borderRadius: theme.radius.image,
  objectFit: 'contain',
  userSelect: 'none',
  selectors: { '[data-single] &': { maxWidth: theme.size.full } },
  '@media': {
    [media.tablet]: {
      maxHeight: theme.size.projectImageTablet,
      selectors: { '&, [data-single] &': { maxWidth: theme.size.projectImageMaxTablet } },
    },
    [media.mobile]: {
      maxHeight: theme.size.projectImageMobile,
      selectors: { '&, [data-single] &': { maxWidth: theme.size.projectImageMaxMobile } },
    },
  },
});

export const content: string = style({
  padding: theme.space.relaxed,
  '@media': { [media.mobile]: { padding: theme.space.comfortable } },
});

export const title: string = style({
  marginBottom: theme.space.compact,
  color: theme.color.accent,
  fontSize: theme.fontSize.pageHeading,
  fontWeight: theme.fontWeight.bold,
  '@media': {
    [media.tablet]: { fontSize: theme.fontSize.subheading },
    [media.mobile]: { fontSize: theme.fontSize.cardTitle },
  },
});

export const role: string = style({
  marginBottom: theme.space.standard,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.bodyLarge,
  fontStyle: 'italic',
  '@media': { [media.mobile]: { fontSize: theme.fontSize.body } },
});

export const description: string = style({
  marginBottom: theme.space.comfortable,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.bodyLarge,
  lineHeight: theme.lineHeight.relaxed,
  '@media': {
    [media.mobile]: { fontSize: theme.fontSize.bodySmall, lineHeight: theme.lineHeight.normal },
  },
});

export const highlights: string = style({
  marginBottom: theme.space.comfortable,
});

export const highlight: string = style({
  display: 'flex',
  marginBottom: theme.space.tight,
  color: theme.color.textDefault,
  lineHeight: theme.lineHeight.tight,
  selectors: {
    '&::before': {
      content: '"▹"',
      marginTop: theme.space.bulletLift,
      marginRight: theme.space.compact,
      color: theme.color.accent,
      fontSize: theme.fontSize.lead,
      lineHeight: theme.lineHeight.tight,
    },
  },
  '@media': { [media.mobile]: { fontSize: theme.fontSize.bodySmall } },
});

export const tags: string = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.space.tight,
  '@media': { [media.mobile]: { gap: theme.space.compact } },
});

export const tag: string = style({
  padding: `${theme.space.compact} ${theme.space.standard}`,
  color: theme.color.accent,
  background: theme.color.cardBackground,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.pill,
  fontSize: theme.fontSize.caption,
  selectors: {
    '&:hover': { background: theme.color.pageBackground, borderColor: theme.color.accent },
  },
  '@media': {
    [media.mobile]: {
      padding: `${theme.space.micro} ${theme.space.tight}`,
      fontSize: theme.fontSize.tag,
    },
  },
});
