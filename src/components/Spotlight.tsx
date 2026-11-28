import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const gradient = (x: number, y: number) =>
  `radial-gradient(600px circle at ${x}px ${y}px, rgba(29, 78, 216, 0.15), transparent 80%)`;

/**
 * Dégradé bleuté en fond :
 * - sur mobile/tablette, il reste fixé en haut à gauche de l'écran, même pendant le scroll ;
 * - sur desktop, il part du coin haut-gauche puis suit le curseur.
 */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Le suivi de la souris n'existe qu'en desktop (≥ 1024 px, breakpoint lg).
    // En dessous, le halo reste fixe en haut à gauche de l'écran.
    const desktop = window.matchMedia('(min-width: 1024px)');

    const onMove = (e: PointerEvent) => {
      if (!desktop.matches || e.pointerType !== 'mouse' || !ref.current) return;
      ref.current.style.background = gradient(e.pageX, e.pageY);
    };
    const onResize = () => {
      if (!desktop.matches && ref.current) ref.current.style.background = gradient(0, 0);
    };

    window.addEventListener('pointermove', onMove);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('pointermove', onMove);
      desktop.removeEventListener('change', onResize);
    };
  }, []);

  return (
    <Box
      ref={ref}
      aria-hidden
      style={{ background: gradient(0, 0) }}
      sx={{
        pointerEvents: 'none',
        // Fixe sur mobile (le halo reste en haut à gauche de l'écran),
        // absolu sur desktop (couvre toute la page, suivi en coordonnées de page).
        position: { xs: 'fixed', lg: 'absolute' },
        inset: 0,
        zIndex: 30,
        transition: 'background 0.3s',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
      }}
    />
  );
}
