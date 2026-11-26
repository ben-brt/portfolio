import { Box, IconButton, Link, Stack, Tooltip, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlineIcon from '@mui/icons-material/EmailOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import { profile } from '../data/profile';
import { colors } from '../theme';

export const sections = [
  { id: 'about', label: 'À propos' },
  { id: 'experience', label: 'Expérience' },
  { id: 'skills', label: 'Compétences' },
  { id: 'education', label: 'Formation' },
];

export default function Header({ active }: { active: string }) {
  return (
    <Box
      component="header"
      sx={{
        pt: { xs: 12, lg: 12 },
        pb: { xs: 2, lg: 12 },
        position: { lg: 'sticky' },
        top: 0,
        height: { lg: '100vh' },
        width: { lg: '48%' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Box>
        <Typography
          component="h1"
          sx={{ fontSize: { xs: 40, sm: 48 }, fontWeight: 700, letterSpacing: '-0.025em', color: colors.textBright, lineHeight: 1.1 }}
        >
          <Link href="#" color="inherit">
            {profile.name}
          </Link>
        </Typography>
        <Typography
          component="h2"
          sx={{ mt: 1.5, fontSize: { xs: 18, sm: 20 }, fontWeight: 500, letterSpacing: '-0.01em', color: colors.textBright }}
        >
          {profile.title}
          <Box component="span" sx={{ color: colors.accent }}>
            {' · '}
            {profile.role}
          </Box>
        </Typography>
        <Typography sx={{ mt: 2, maxWidth: 340 }}>{profile.tagline}</Typography>
        <Stack direction="row" spacing={0.75} sx={{ mt: 2, fontSize: 14, alignItems: 'center' }}>
          <PlaceOutlinedIcon sx={{ fontSize: 16 }} />
          <span>{profile.location}</span>
        </Stack>

        <Box component="nav" aria-label="Navigation" sx={{ display: { xs: 'none', lg: 'block' }, mt: 8 }}>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, width: 'max-content' }}>
            {sections.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <Link
                    href={`#${id}`}
                    aria-current={isActive ? 'true' : undefined}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: 1.5,
                      '& .bar': {
                        mr: 2,
                        height: '1px',
                        width: isActive ? 64 : 32,
                        backgroundColor: isActive ? colors.textBright : '#475569',
                        transition: 'all 0.2s',
                      },
                      '& .label': {
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: isActive ? colors.textBright : '#64748b',
                        transition: 'color 0.2s',
                      },
                      '&:hover .bar, &:focus-visible .bar': { width: 64, backgroundColor: colors.textBright },
                      '&:hover .label, &:focus-visible .label': { color: colors.textBright },
                    }}
                  >
                    <span className="bar" />
                    <span className="label">{label}</span>
                  </Link>
                </li>
              );
            })}
          </Box>
        </Box>
      </Box>

      <Stack direction="row" spacing={1} sx={{ mt: 4, ml: -1, p: 0, mb: 0 }} component="ul" aria-label="Réseaux">
        <Box component="li" sx={{ listStyle: 'none' }}>
          <Tooltip title="LinkedIn">
            <IconButton href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" sx={iconSx}>
              <LinkedInIcon />
            </IconButton>
          </Tooltip>
        </Box>
        <Box component="li" sx={{ listStyle: 'none' }}>
          <Tooltip title={profile.email}>
            <IconButton href={`mailto:${profile.email}`} aria-label="E-mail" sx={iconSx}>
              <MailOutlineIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </Stack>
    </Box>
  );
}

const iconSx = { color: colors.text, '&:hover': { color: colors.textBright, backgroundColor: 'transparent' } };
