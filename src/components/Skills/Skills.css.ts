import { style } from '@vanilla-extract/css';
import { theme } from '../../styles/theme.css';
import { media } from '../../styles/tokens';

export const section: string = style({ paddingBottom: theme.space.sectionLarge });

export const grid: string = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gridAutoRows: '1fr',
  gap: theme.space.relaxed,
  maxWidth: theme.size.skillsMax,
  marginInline: 'auto',
  '@media': {
    [media.tablet]: { gridTemplateColumns: 'repeat(3, 1fr)', gap: theme.space.comfortable },
    [media.mobile]: { gridTemplateColumns: 'repeat(2, 1fr)', gap: theme.space.standard },
  },
});

export const card: string = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.space.standard,
  padding: `${theme.space.relaxed} ${theme.space.comfortable}`,
  color: theme.color.textDefault,
  background: theme.color.cardBackground,
  border: `${theme.border.thin} solid ${theme.color.border}`,
  borderRadius: theme.radius.card,
  boxShadow: theme.shadow.small,
  transitionProperty: 'transform',
  transitionDuration: theme.duration.normal,
  selectors: {
    '&:hover': {
      borderColor: theme.color.accent,
      boxShadow: theme.shadow.large,
      transform: 'translateY(-5px)',
    },
  },
  '@media': {
    [media.tablet]: { padding: `${theme.space.comfortable} ${theme.space.standard}` },
    [media.mobile]: {
      gap: theme.space.tight,
      padding: `${theme.space.comfortable} ${theme.space.tight}`,
    },
  },
});

export const icon: string = style({ width: theme.size.skillIcon, height: theme.size.skillIcon });

export const name: string = style({
  fontSize: theme.fontSize.bodyLarge,
  fontWeight: theme.fontWeight.medium,
  textAlign: 'center',
  '@media': {
    [media.tablet]: { fontSize: theme.fontSize.body },
    [media.mobile]: { fontSize: theme.fontSize.bodySmall },
  },
});
