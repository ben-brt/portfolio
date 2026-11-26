import { Box, Chip } from '@mui/material';
import { colors } from '../theme';

export default function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <Box component="ul" aria-label={label} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, p: 0, m: 0, mt: 2, listStyle: 'none' }}>
      {items.map((item) => (
        <li key={item}>
          <Chip
            label={item}
            size="small"
            sx={{
              height: 26,
              fontSize: 12,
              fontWeight: 500,
              color: colors.accent,
              backgroundColor: colors.accentBg,
              borderRadius: 999,
              '& .MuiChip-label': { px: 1.5 },
            }}
          />
        </li>
      ))}
    </Box>
  );
}
