import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

/** Halo lumineux qui suit le curseur (desktop uniquement). */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !ref.current) return;
      ref.current.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(29, 78, 216, 0.15), transparent 80%)`;
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <Box
      ref={ref}
      aria-hidden
      sx={{
        pointerEvents: 'none',
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        display: { xs: 'none', lg: 'block' },
        transition: 'background 0.3s',
      }}
    />
  );
}
