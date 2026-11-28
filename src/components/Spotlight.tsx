import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const gradient = (x: number, y: number) =>
  `radial-gradient(600px circle at ${x}px ${y}px, rgba(29, 78, 216, 0.15), transparent 80%)`;

export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');

    let frame = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      frame = 0;
      if (ref.current) ref.current.style.background = gradient(x, y);
    };

    const onMove = (e: MouseEvent) => {
      if (!desktop.matches) return;
      x = e.pageX;
      y = e.pageY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onResize = () => {
      if (desktop.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      if (ref.current) ref.current.style.background = gradient(0, 0);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    desktop.addEventListener('change', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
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
        position: { xs: 'fixed', lg: 'absolute' },
        inset: 0,
        zIndex: 30,
      }}
    />
  );
}
