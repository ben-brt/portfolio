import { Box, Typography } from '@mui/material';
import { experiences } from '../data/profile';
import { colors } from '../theme';
import Chips from './Chips';

/**
 * Liste des expériences. Sur desktop, survoler une carte la met en avant
 * et atténue les autres.
 */
export default function ExperienceList() {
  return (
    <Box
      component="ol"
      sx={{
        listStyle: 'none',
        p: 0,
        m: 0,
        '@media (min-width: 1200px)': {
          '&:hover > li': { opacity: 0.5 },
          '& > li:hover': { opacity: 1 },
        },
      }}
    >
      {experiences.map((exp) => (
        <Box component="li" key={`${exp.company}-${exp.period}`} sx={{ mb: 6, transition: 'opacity 0.2s' }}>
          <Box
            sx={{
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '2fr 6fr' },
              gap: { xs: 1, sm: 4 },
              '&::before': {
                content: '""',
                position: 'absolute',
                inset: { xs: 0, lg: '-16px -24px' },
                borderRadius: 2,
                transition: 'all 0.2s',
                display: { xs: 'none', lg: 'block' },
              },
              '@media (min-width: 1200px)': {
                '&:hover::before': {
                  backgroundColor: colors.cardHover,
                  boxShadow: 'inset 0 1px 0 0 rgba(148, 163, 184, 0.1)',
                  backdropFilter: 'blur(4px)',
                },
                '&:hover .exp-title': { color: colors.accent },
              },
            }}
          >
            <Typography
              component="header"
              aria-label={exp.period}
              sx={{ position: 'relative', mt: 0.5, fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#64748b' }}
            >
              {exp.period}
            </Typography>
            <Box sx={{ position: 'relative' }}>
              <Typography
                component="h3"
                className="exp-title"
                sx={{ fontWeight: 500, lineHeight: 1.4, color: colors.textBright, transition: 'color 0.2s' }}
              >
                {exp.title}
                <Box component="span" sx={{ display: 'block', color: colors.text, fontWeight: 400 }}>
                  {exp.company}
                  {exp.context && ` — ${exp.context}`}
                </Box>
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {exp.description}
              </Typography>
              {exp.highlights && (
                <Box component="ul" sx={{ mt: 1.5, mb: 0, pl: 2.25, '& li': { fontSize: 14, lineHeight: 1.6, mb: 0.5 }, '& li::marker': { color: colors.accent } }}>
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </Box>
              )}
              <Chips items={exp.tech} label="Technologies utilisées" />
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
