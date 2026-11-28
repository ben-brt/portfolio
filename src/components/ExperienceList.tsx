import { Box, Typography } from '@mui/material';
import { experiences } from '../data/profile';
import { colors, metaLabel, reveal, rowGrid } from '../theme';
import Chips from './Chips';

export default function ExperienceList() {
  return (
    <Box
      component="ol"
      sx={(theme) => ({
        listStyle: 'none',
        p: 0,
        m: 0,
        [theme.breakpoints.up('lg')]: {
          '&:hover > li': { opacity: 0.5 },
          '& > li:hover': { opacity: 1 },
        },
      })}
    >
      {experiences.map((exp, i) => (
        <Box component="li" key={`${exp.company}-${exp.period}`} sx={{ ...reveal(6 + i), mb: '48px', transition: 'opacity 0.15s' }}>
          <Box
            sx={(theme) => ({
              ...rowGrid,
              position: 'relative',
              pb: '4px',
              '&::before': {
                content: '""',
                position: 'absolute',
                inset: '-16px -24px',
                zIndex: 0,
                borderRadius: '6px',
                transition: 'all 0.15s',
                display: 'none',
              },
              [theme.breakpoints.up('lg')]: {
                '&::before': { display: 'block' },
                '&:hover::before': {
                  backgroundColor: colors.cardHover,
                  boxShadow: 'inset 0 1px 0 0 rgba(148, 163, 184, 0.1)',
                  backdropFilter: 'blur(4px)',
                },
                '&:hover .exp-title': { color: colors.accent },
              },
            })}
          >
            <Typography component="header" className="row-meta" sx={{ ...metaLabel, position: 'relative', zIndex: 1 }}>
              {exp.period}
            </Typography>
            <Box className="row-body" sx={{ position: 'relative', zIndex: 1 }}>
              <Typography
                component="h3"
                className="exp-title"
                sx={{ fontWeight: 500, lineHeight: 1.375, color: colors.textBright, transition: 'color 0.15s' }}
              >
                {exp.title}
                <Box component="span" sx={{ display: 'block', color: colors.text, fontWeight: 400 }}>
                  {exp.company}
                  {exp.context && ` - ${exp.context}`}
                </Box>
              </Typography>
              <Typography variant="body2" sx={{ mt: '8px' }}>
                {exp.description}
              </Typography>
              {exp.tracks?.map((track) => (
                <Box
                  key={track.label}
                  sx={{ mt: '20px', pl: '16px', borderLeft: '2px solid rgba(94, 234, 212, 0.25)' }}
                >
                  <Typography
                    component="h4"
                    sx={{
                      fontSize: '12px',
                      lineHeight: '16px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: colors.textBright,
                    }}
                  >
                    {track.label}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: '6px' }}>
                    {track.description}
                  </Typography>
                  <Chips items={track.tech} label={`${track.label} : technologies`} />
                </Box>
              ))}
              {exp.tech && <Chips items={exp.tech} label="Technologies utilisées" />}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
