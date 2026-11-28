import { useEffect, useState, type ReactNode } from 'react';
import { Box, Link, Stack, Typography } from '@mui/material';
import { about, profile } from './data/profile';
import { colors, reveal } from './theme';
import Header, { sections } from './components/Header';
import Section from './components/Section';
import Spotlight from './components/Spotlight';
import RichText from './components/RichText';
import ExperienceList from './components/ExperienceList';
import Skills from './components/Skills';
import Education from './components/Education';

/**
 * Suit la section visible pour surligner l'entrée de navigation correspondante.
 * La section active est la dernière dont le haut a dépassé 40 % de la hauteur de l'écran.
 * En bas de page, c'est toujours la dernière section : une section courte en fin de page
 * ne peut pas remonter jusqu'à ce seuil.
 */
function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2;
      if (atBottom) {
        setActive(sections[sections.length - 1].id);
        return;
      }
      const threshold = window.innerHeight * 0.4;
      let current = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return active;
}

/** Lien du pied de page : gris clair, vert au survol. */
function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      sx={{
        fontWeight: 500,
        color: colors.text,
        transition: 'color 0.15s',
        '&:hover, &:focus-visible': { color: colors.accent },
      }}
    >
      {children}
    </Link>
  );
}

export default function App() {
  const active = useActiveSection();

  return (
    <Box sx={{ position: 'relative' }}>
      <Spotlight />
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          mx: 'auto',
          minHeight: '100vh',
          maxWidth: '1280px',
          px: { xs: '24px', md: '48px' },
          py: { xs: '48px', md: '64px', lg: 0 },
          display: { lg: 'flex' },
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <Header active={active} />

        <Box component="main" sx={{ pt: '96px', pb: { lg: '96px' }, width: { lg: '52%' } }}>
          <Section id="about" label="À propos">
            <Stack spacing={2}>
              {about.map((p, i) => (
                <Typography key={i} sx={reveal(1 + i)}>
                  <RichText text={p} />
                </Typography>
              ))}
            </Stack>
          </Section>

          <Section id="experience" label="Expérience">
            <ExperienceList />
            <Link
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              sx={{
                ...reveal(10),
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                fontWeight: 600,
                color: colors.textBright,
                '& .arrow': { transition: 'transform 0.2s' },
                '&:hover .arrow': { transform: 'translate(3px, -3px)' },
                '&:hover': { color: colors.accent },
              }}
            >
              Voir le profil LinkedIn complet <span className="arrow">↗</span>
            </Link>
          </Section>

          <Section id="skills" label="Compétences">
            <Skills />
          </Section>

          <Section id="education" label="Formation">
            <Education />
          </Section>

          <Box component="footer" sx={{ ...reveal(12), pb: { xs: '64px', sm: 0 }, maxWidth: '448px' }}>
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              Conçu et développé avec <FooterLink href="https://react.dev">React</FooterLink> et{' '}
              <FooterLink href="https://mui.com/material-ui/">Material UI</FooterLink>, hébergé sur{' '}
              <FooterLink href="https://pages.github.com">GitHub Pages</FooterLink>.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
