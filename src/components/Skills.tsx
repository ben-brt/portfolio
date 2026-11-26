import { Box, Stack, Typography } from '@mui/material';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import { certifications, skills } from '../data/profile';
import { colors } from '../theme';
import Chips from './Chips';

export default function Skills() {
  return (
    <Stack spacing={4}>
      {skills.map((group) => (
        <Box key={group.label} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '2fr 6fr' }, gap: { xs: 0, sm: 4 } }}>
          <Typography sx={{ mt: 2.5, fontSize: 12, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#64748b' }}>
            {group.label}
          </Typography>
          <Chips items={group.items} label={group.label} />
        </Box>
      ))}

      <Box sx={{ pt: 2 }}>
        <Typography component="h3" sx={{ fontWeight: 500, color: colors.textBright, mb: 2 }}>
          Certifications
        </Typography>
        <Stack component="ul" spacing={1.5} sx={{ p: 0, m: 0, listStyle: 'none' }}>
          {certifications.map((c) => (
            <Box component="li" key={c} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
              <WorkspacePremiumOutlinedIcon sx={{ color: colors.accent, fontSize: 20, mt: 0.25 }} />
              <Typography variant="body2" sx={{ fontSize: 15 }}>
                {c}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Stack>
  );
}
