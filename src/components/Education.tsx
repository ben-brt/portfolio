import { Box, Typography } from '@mui/material';
import { education } from '../data/profile';
import { colors, metaLabel, reveal, rowGrid } from '../theme';

export default function Education() {
  return (
    <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {education.map((e) => (
        <Box component="li" key={e.school} sx={{ ...rowGrid, ...reveal(12), mb: '48px' }}>
          <Typography component="header" className="row-meta" sx={metaLabel}>
            {e.period}
          </Typography>
          <div className="row-body">
            <Typography component="h3" sx={{ fontWeight: 500, lineHeight: 1.375, color: colors.textBright }}>
              {e.school}
            </Typography>
            <Typography variant="body2" sx={{ mt: '8px' }}>
              {e.degree}
            </Typography>
          </div>
        </Box>
      ))}
    </Box>
  );
}
