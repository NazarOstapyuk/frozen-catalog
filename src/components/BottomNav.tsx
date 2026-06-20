'use client';
import Box from '@mui/material/Box';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  { href: '/', label: 'Каталог' },
  { href: '/about', label: 'Про нас' },
  { href: '/contacts', label: 'Контакти' },
] as const;

export default function BottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' || pathname.startsWith('/product') : pathname === href;

  return (
    <Box
      component="nav"
      sx={{
        display: { xs: 'flex', sm: 'none' },
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        justifyContent: 'space-around',
        alignItems: 'center',
        px: '10px',
        pt: '9px',
        pb: '26px',
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'rgba(244,245,243,0.92)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {ITEMS.map(({ href, label }) => {
        const active = isActive(href);
        return (
          <Box
            key={href}
            component={Link}
            href={href}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '5px',
              px: 2,
              py: '4px',
              textDecoration: 'none',
            }}
          >
            <Box
              sx={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                bgcolor: active ? 'primary.main' : 'transparent',
              }}
            />
            <Box
              component="span"
              sx={{
                fontSize: '12.5px',
                letterSpacing: '0.2px',
                fontWeight: active ? 700 : 600,
                color: active ? 'primary.dark' : 'text.secondary',
              }}
            >
              {label}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
