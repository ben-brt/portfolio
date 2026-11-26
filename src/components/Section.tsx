import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';
import { colors } from '../theme';

interface Props {
  id: string;
  label: string;
  children: ReactNode;
}

/**
 * Section de contenu. Sur mobile, le titre reste collé en haut pendant le scroll ;
 * sur desktop, il est masqué (la navigation du header prend le relais).
 */
export default function Section({ id, label, children }: Props) {
  return (
    <Box
      component="section"
      id={id}
      aria-label={label}
      sx={{ mb: { xs: 8, md: 12, lg: 18 }, scrollMarginTop: { xs: 64, lg: 96 } }}
    >
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          mx: { xs: -3, md: -6 },
          mb: 2,
          px: { xs: 3, md: 6 },
          py: 2.5,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(8px)',
          display: { lg: 'none' },
        }}
      >
        <Typography
          component="h2"
          sx={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: colors.textBright }}
        >
          {label}
        </Typography>
      </Box>
      <Typography component="h2" sx={visuallyHidden}>
        {label}
      </Typography>
      {children}
    </Box>
  );
}

const visuallyHidden = {
  display: { xs: 'none', lg: 'block' },
  position: 'absolute',
  // Valeurs en px explicites : dans `sx`, un nombre entre 0 et 1 est interprété comme un pourcentage.
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  border: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
} as const;
