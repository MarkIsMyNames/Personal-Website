import { style } from '@vanilla-extract/css';
import { gradientText } from '../../styles/shared.css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const section: string = style({
  paddingTop: theme.space.section,
  paddingBottom: theme.space.sectionLarge,
  textAlign: 'center',
  '@media': {
    [media.mobile]: { paddingTop: theme.space.micro, paddingBottom: theme.space.wide },
  },
});

export const content: string = style({ maxWidth: theme.size.bioMax, marginInline: 'auto' });

export const photo: string = style({
  width: theme.size.profileImage,
  height: theme.size.profileImage,
  marginBottom: theme.space.standard,
  border: `${theme.border.thick} solid ${theme.color.accent}`,
  borderRadius: theme.radius.circle,
  boxShadow: theme.shadow.large,
  objectFit: 'cover',
  '@media': {
    [media.tablet]: {
      width: theme.size.profileImageTablet,
      height: theme.size.profileImageTablet,
    },
    [media.mobile]: {
      width: theme.size.profileImageMobile,
      height: theme.size.profileImageMobile,
    },
  },
});

export const name: string = style([
  gradientText,
  {
    width: 'fit-content',
    margin: `${theme.space.none} auto ${theme.space.compact}`,
    fontSize: theme.fontSize.profileName,
    fontWeight: theme.fontWeight.bold,
    '@media': {
      [media.tablet]: { fontSize: theme.fontSize.pageHeading },
      [media.mobile]: { fontSize: theme.fontSize.cardHeading },
    },
  },
]);

export const title: string = style({
  marginBottom: theme.space.comfortable,
  color: theme.color.accent,
  fontSize: theme.fontSize.subheading,
  fontWeight: theme.fontWeight.medium,
  '@media': {
    [media.tablet]: { fontSize: theme.fontSize.lead },
    [media.mobile]: { fontSize: theme.fontSize.bodyLarge },
  },
});

export const text: string = style({
  marginBottom: theme.space.standard,
  color: theme.color.textMuted,
  fontSize: theme.fontSize.lead,
  lineHeight: theme.lineHeight.relaxed,
  '@media': {
    [media.mobile]: { fontSize: theme.fontSize.bodySmall, lineHeight: theme.lineHeight.normal },
  },
});

export const sentence: string = style({ display: 'block' });

export const education: string = style({
  color: theme.color.textMuted,
  fontSize: theme.fontSize.bodyLarge,
  fontStyle: 'italic',
  '@media': { [media.mobile]: { fontSize: theme.fontSize.caption } },
});
