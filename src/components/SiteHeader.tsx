'use client';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandMark from './BrandMark';

const ITEMS = [
  { href: '/', label: 'Каталог' },
  { href: '/about', label: 'Про нас' },
  { href: '/contacts', label: 'Контакти' },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' || pathname.startsWith('/product') : pathname === href;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        display: { xs: 'none', sm: 'flex' },
        bgcolor: 'rgba(244,245,243,0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1100,
          width: '100%',
          mx: 'auto',
          px: { sm: 3 },
          justifyContent: 'space-between',
        }}
      >
        <Box
          component={Link}
          href="/"
          aria-label="7 СОРОК"
          sx={{ display: 'flex', textDecoration: 'none' }}
        >
          <BrandMark h={34} />
        </Box>
        <Box component="nav" sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {ITEMS.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Box
                key={href}
                component={Link}
                href={href}
                sx={{
                  fontSize: '15px',
                  fontWeight: active ? 700 : 600,
                  color: active ? 'primary.dark' : 'text.secondary',
                  textDecoration: 'none',
                  transition: 'color .15s ease',
                }}
              >
                {label}
              </Box>
            );
          })}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
