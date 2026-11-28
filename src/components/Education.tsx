import type { ReactNode } from 'react';
import { Box, Link, Typography } from '@mui/material';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import { certifications, education } from '../data/profile';
import { colors, metaLabel, reveal } from '../theme';

interface EntryProps {
  icon: ReactNode;
  title: string;
  subtitle?: string;
  href?: string;
  meta?: string;
}

function Entry({ icon, title, subtitle, href, meta }: EntryProps) {
  return (
    <Box component="li" sx={{ ...reveal(12), display: 'flex', alignItems: 'flex-start', gap: '16px', mb: '28px' }}>
      <Box
        aria-hidden
        sx={{
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
          width: '40px',
          height: '40px',
          borderRadius: '9999px',
          color: colors.accent,
          backgroundColor: colors.accentBg,
          '& svg': { fontSize: '20px' },
        }}
      >
        {icon}
      </Box>
      <Box sx={{ pt: '1px' }}>
        <Typography component="h3" sx={{ fontWeight: 500, lineHeight: 1.375, color: colors.textBright }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ mt: '4px' }}>
            {href ? (
              <Link
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: colors.text,
                  fontWeight: 500,
                  transition: 'color 0.15s',
                  '& .arrow': { transition: 'transform 0.15s' },
                  '&:hover, &:focus-visible': { color: colors.accent },
                  '&:hover .arrow, &:focus-visible .arrow': { transform: 'translate(2px, -2px)' },
                }}
              >
                {subtitle}
                <span className="arrow">↗</span>
              </Link>
            ) : (
              subtitle
            )}
          </Typography>
        )}
        {meta && <Typography sx={{ ...metaLabel, mt: '6px', mb: 0 }}>{meta}</Typography>}
      </Box>
    </Box>
  );
}

export default function Education() {
  return (
    <div>
      <Box component="ul" aria-label="Formation" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {education.map((e) => (
          <Entry key={e.school} icon={<SchoolOutlinedIcon />} title={e.school} subtitle={e.degree} meta={e.period} />
        ))}
      </Box>
      <Box component="ul" aria-label="Certifications" sx={{ listStyle: 'none', p: 0, m: 0, mt: '40px' }}>
        {certifications.map((c) => (
          <Entry key={c.name} icon={<WorkspacePremiumOutlinedIcon />} title={c.name} subtitle={c.issuer} href={c.url} />
        ))}
      </Box>
    </div>
  );
}
