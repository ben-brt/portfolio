import { Box, Link, Tooltip, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlineIcon from '@mui/icons-material/EmailOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import { profile } from '../data/profile';
import { colors, reveal } from '../theme';

export const sections = [
  { id: 'about', label: 'À propos' },
  { id: 'experience', label: 'Expérience' },
  { id: 'skills', label: 'Compétences' },
  { id: 'education', label: 'Formation et certifications' },
];

export default function Header({ active }: { active: string }) {
  return (
    <Box
      component="header"
      sx={(theme) => ({
        [theme.breakpoints.up('lg')]: {
          position: 'sticky',
          top: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          maxHeight: '100vh',
          width: '48%',
          py: '96px',
        },
      })}
    >
      <div>
        <Typography
          component="h1"
          sx={{
            ...reveal(0),
            fontSize: { xs: '36px', sm: '48px' },
            lineHeight: 1,
            fontWeight: 700,
            letterSpacing: '-0.025em',
            color: colors.textBright,
          }}
        >
          <Link href="#" color="inherit">
            {profile.name}
          </Link>
        </Typography>
        <Typography
          component="h2"
          sx={{
            ...reveal(1),
            mt: '12px',
            fontSize: { xs: '18px', sm: '20px' },
            lineHeight: { xs: '28px', sm: '28px' },
            fontWeight: 500,
            letterSpacing: '-0.025em',
            color: colors.textBright,
          }}
        >
          {profile.title}
        </Typography>
        <Box
          sx={{
            ...reveal(2),
            mt: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            px: '12px',
            py: '4px',
            borderRadius: '9999px',
            fontSize: '13px',
            lineHeight: '20px',
            fontWeight: 500,
            color: colors.accent,
            backgroundColor: colors.accentBg,
          }}
        >
          <AutoAwesomeOutlinedIcon sx={{ fontSize: '15px' }} />
          {profile.role}
        </Box>
        <Typography sx={{ ...reveal(3), mt: '16px', maxWidth: '320px', lineHeight: 1.5 }}>{profile.tagline}</Typography>
        <Box sx={{ ...reveal(4), mt: '16px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', lineHeight: '20px' }}>
          <PlaceOutlinedIcon sx={{ fontSize: '16px' }} />
          <span>{profile.location}</span>
        </Box>

        <Box component="nav" aria-label="Navigation" sx={{ display: { xs: 'none', lg: 'block' } }}>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: '64px', width: 'max-content' }}>
            {sections.map(({ id, label }, i) => {
              const isActive = active === id;
              return (
                <Box component="li" key={id} sx={reveal(5 + i)}>
                  <Link
                    href={`#${id}`}
                    aria-current={isActive ? 'true' : undefined}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: '12px',
                      '& .bar': {
                        mr: '16px',
                        height: '1px',
                        width: isActive ? '64px' : '32px',
                        backgroundColor: isActive ? colors.textBright : '#475569',
                        transition: 'all 0.15s',
                      },
                      '& .label': {
                        fontSize: '12px',
                        lineHeight: '16px',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: isActive ? colors.textBright : '#64748b',
                        transition: 'color 0.15s',
                      },
                      '&:hover .bar, &:focus-visible .bar': { width: '64px', backgroundColor: colors.textBright },
                      '&:hover .label, &:focus-visible .label': { color: colors.textBright },
                    }}
                  >
                    <span className="bar" />
                    <span className="label">{label}</span>
                  </Link>
                </Box>
              );
            })}
          </Box>
        </Box>
      </div>

      <Box
        component="ul"
        aria-label="Réseaux"
        sx={{ listStyle: 'none', p: 0, m: 0, ml: '4px', mt: '32px', display: 'flex', alignItems: 'center' }}
      >
        <Box component="li" sx={{ ...reveal(5 + sections.length), mr: '20px', flexShrink: 0 }}>
          <Tooltip title="LinkedIn">
            <Link href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" sx={iconSx}>
              <LinkedInIcon />
            </Link>
          </Tooltip>
        </Box>
        <Box component="li" sx={{ ...reveal(6 + sections.length), mr: '20px', flexShrink: 0 }}>
          <Tooltip title={profile.email}>
            <Link href={`mailto:${profile.email}`} aria-label="E-mail" sx={iconSx}>
              <MailOutlineIcon />
            </Link>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
}

const iconSx = {
  display: 'block',
  color: colors.text,
  transition: 'color 0.15s',
  '& svg': { display: 'block', width: '24px', height: '24px' },
  '&:hover, &:focus-visible': { color: colors.accent },
};
