import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const section: string = style({
  marginTop: theme.space.section,
  padding: `${theme.space.section} ${theme.space.standard}`,
  background: theme.color.sectionBackground,
  borderRadius: theme.radius.card,
  boxShadow: theme.shadow.large,
  textAlign: 'center',
  '@media': {
    [media.mobile]: {
      marginTop: theme.space.relaxed,
      padding: `${theme.space.wide} ${theme.space.standard}`,
    },
  },
});

export const links: string = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.space.comfortable,
  maxWidth: theme.size.contactMax,
  marginInline: 'auto',
  '@media': { [media.mobile]: { maxWidth: theme.size.contactMaxMobile } },
});

export const item: string = style({ width: theme.size.full });

export const link: string = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: theme.space.standard,
  padding: `${theme.space.standard} ${theme.space.relaxed}`,
  color: theme.color.textDefault,
  background: theme.color.cardBackground,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.control,
  fontSize: theme.fontSize.bodyLarge,
  textDecoration: 'none',
  transitionProperty: 'transform',
  transitionDuration: theme.duration.normal,
  selectors: {
    '&:hover': {
      background: theme.color.pageBackground,
      borderColor: theme.color.accent,
      boxShadow: theme.shadow.large,
      transform: 'translateY(-2px)',
    },
  },
  '@media': {
    [media.tablet]: { fontSize: theme.fontSize.body },
    [media.mobile]: { fontSize: theme.fontSize.caption },
  },
});

export const icon: string = style({
  width: theme.size.contactIcon,
  height: theme.size.contactIcon,
});
