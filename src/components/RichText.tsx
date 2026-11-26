import { Box } from '@mui/material';
import { colors } from '../theme';

/** Rend un texte en mettant en valeur les segments **entre doubles astérisques**. */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith('**') ? (
          <Box key={i} component="strong" sx={{ color: colors.textBright, fontWeight: 500 }}>
            {part.slice(2, -2)}
          </Box>
        ) : (
          part
        ),
      )}
    </>
  );
}
