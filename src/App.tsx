import { useEffect, useState } from 'react';
import { Box, Link, Stack, Typography } from '@mui/material';
import { about, profile } from './data/profile';
import { colors } from './theme';
import Header, { sections } from './components/Header';
import Section from './components/Section';
import Spotlight from './components/Spotlight';
import RichText from './components/RichText';
import ExperienceList from './components/ExperienceList';
import Skills from './components/Skills';
import Education from './components/Education';

/** Suit la section visible pour surligner l'entrée de navigation correspondante. */
function useActiveSection() {
  const [active, setActive] = useState(sections[0].id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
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
          maxWidth: 1280,
          px: { xs: 3, md: 6, lg: 12 },
          display: { lg: 'flex' },
          justifyContent: 'space-between',
          gap: 4,
        }}
      >
        <Header active={active} />

        <Box component="main" sx={{ pt: { xs: 4, lg: 12 }, width: { lg: '52%' } }}>
          <Section id="about" label="À propos">
            <Stack spacing={2}>
              {about.map((p, i) => (
                <Typography key={i}>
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

          <Box component="footer" sx={{ pb: { xs: 8, lg: 12 }, maxWidth: 440 }}>
            <Typography variant="body2" sx={{ color: '#64748b' }}>
              Conçu et développé avec{' '}
              <Box component="span" sx={{ color: colors.text }}>React</Box> et{' '}
              <Box component="span" sx={{ color: colors.text }}>Material UI</Box>, hébergé sur{' '}
              <Box component="span" sx={{ color: colors.text }}>GitHub Pages</Box>. Police Inter.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
