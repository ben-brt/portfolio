import { Box, Typography } from '@mui/material';
import { skills } from '../data/profile';
import { metaLabel, reveal, rowGrid } from '../theme';
import Chips from './Chips';

export default function Skills() {
  return (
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
  );
}
