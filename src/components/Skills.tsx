import { Box, Typography } from '@mui/material';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import { certifications, skills } from '../data/profile';
import { colors, metaLabel, reveal, rowGrid } from '../theme';
import Chips from './Chips';

export default function Skills() {
  return (
    <div>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {skills.map((group) => (
          <Box component="li" key={group.label} sx={{ ...rowGrid, ...reveal(12), mb: '24px' }}>
            <Typography className="row-meta" sx={{ ...metaLabel, mt: { sm: '18px' } }}>
              {group.label}
            </Typography>
            <Box className="row-body" sx={{ '& > ul': { mt: 0 } }}>
              <Chips items={group.items} label={group.label} />
            </Box>
          </Box>
        ))}
      </Box>

      <Box sx={{ mt: '48px' }}>
        <Typography component="h3" sx={{ fontWeight: 500, lineHeight: 1.375, color: colors.textBright, mb: '16px' }}>
          Certifications
        </Typography>
        <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none' }}>
          {certifications.map((c) => (
            <Box component="li" key={c} sx={{ ...reveal(12), display: 'flex', gap: '12px', alignItems: 'flex-start', mb: '12px' }}>
              <WorkspacePremiumOutlinedIcon sx={{ color: colors.accent, fontSize: '20px', mt: '1px' }} />
              <Typography variant="body2">{c}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </div>
  );
}
