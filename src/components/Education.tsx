import { Box, Typography } from '@mui/material';
import { education } from '../data/profile';
import { colors } from '../theme';

export default function Education() {
  return (
    <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {education.map((e) => (
        <Box
          component="li"
          key={e.school}
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '2fr 6fr' }, gap: { xs: 0.5, sm: 4 }, mb: 4 }}
        >
          <Typography sx={{ mt: 0.5, fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#64748b' }}>
            {e.period}
          </Typography>
          <Box>
            <Typography component="h3" sx={{ fontWeight: 500, color: colors.textBright }}>
              {e.school}
            </Typography>
            <Typography variant="body2">{e.degree}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
