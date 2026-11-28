import { Box } from '@mui/material';
import { colors } from '../theme';

/** Pastilles de technologies (12px, padding 4px 12px, marges 8px/6px). */
export default function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <Box component="ul" aria-label={label} sx={{ display: 'flex', flexWrap: 'wrap', p: 0, m: 0, mt: '8px', listStyle: 'none' }}>
      {items.map((item) => (
        <Box component="li" key={item} sx={{ mr: '6px', mt: '8px' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              px: '12px',
              py: '4px',
              borderRadius: '9999px',
              fontSize: '12px',
              lineHeight: '20px',
              fontWeight: 500,
              color: colors.accent,
              backgroundColor: colors.accentBg,
            }}
          >
            {item}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
