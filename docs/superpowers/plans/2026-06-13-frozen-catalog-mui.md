# Frozen Catalog MUI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Реалізувати каталог «7 СОРОК» в поточному Next.js 16 проекті з MUI замість Tailwind — повністю адаптивний (мобіл/таблет/десктоп), з QR-сценарієм.

**Architecture:** Кастомна MUI тема з дизайн-токенами, breakpoints 640/1024px. На мобілі `BottomNavigation`, на десктопі `AppBar`. `ProductSheet` = `Drawer` (мобіл/таблет) або `Dialog` (десктоп). Дані статичні в `lib/products.ts`.

**Tech Stack:** Next.js 16 App Router, TypeScript, React 19, MUI v7 (`@mui/material`, `@emotion/react`, `@emotion/styled`)

**Дизайн-еталон:** `forAI/README.md`, `forAI/references/catalog-app.jsx`

---

## Файлова структура

```
src/
├── theme/
│   ├── theme.ts          ← createTheme з токенами + breakpoints
│   └── shadows.ts        ← константи тіней
├── lib/
│   └── products.ts       ← типи + 12 позицій + хелпери
├── app/
│   ├── providers.tsx     ← 'use client' ThemeProvider + CssBaseline
│   ├── layout.tsx        ← Manrope шрифт + Providers + SiteHeader + BottomNav
│   ├── page.tsx          ← <Catalog />
│   ├── about/page.tsx
│   ├── contacts/page.tsx
│   └── product/[id]/page.tsx
└── components/
    ├── Photo.tsx
    ├── BrandMark.tsx
    ├── ProductCard.tsx
    ├── BottomNav.tsx
    ├── SiteHeader.tsx
    ├── Catalog.tsx
    └── ProductSheet.tsx
```

---

## Task 1: Setup — MUI, тема, layout

**Files:**
- Modify: `package.json` (install)
- Create: `src/theme/theme.ts`
- Create: `src/theme/shadows.ts`
- Create: `src/app/providers.tsx`
- Modify: `src/app/layout.tsx`
- Copy: `public/logo-7sorok.png`

- [ ] **Step 1: Перевір Next.js 16 docs**

```bash
ls node_modules/next/dist/docs/
```

Якщо папка існує — переглянь `app-router.md` або `routing.md` на предмет змін у `params`, `generateMetadata`, `generateStaticParams`.

- [ ] **Step 2: Встанови MUI**

```bash
npm install @mui/material @emotion/react @emotion/styled
```

Очікуваний результат: пакети з'являються в `node_modules`, `package.json` оновлено.

- [ ] **Step 3: Скопіюй логотип**

```bash
cp forAI/project/public/logo-7sorok.png public/logo-7sorok.png
```

- [ ] **Step 4: Створи `src/theme/shadows.ts`**

```typescript
export const SHADOWS = {
  card: '0 1px 2px rgba(22,24,29,.04), 0 8px 22px -14px rgba(22,24,29,.22)',
  sheet: '0 -10px 40px rgba(22,24,29,.25)',
  nutri: '0 6px 20px -16px rgba(22,24,29,.4)',
};
```

- [ ] **Step 5: Створи `src/theme/theme.ts`**

```typescript
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 640, md: 1024, lg: 1280, xl: 1536 },
  },
  palette: {
    background: {
      default: '#F4F5F3',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#16181D',
      secondary: '#5C6068',
      disabled: '#9AA0A8',
    },
    primary: {
      main: '#1E40C0',
      dark: '#16319A',
      light: '#E7ECFB',
      contrastText: '#FFFFFF',
    },
    divider: 'rgba(22,24,29,0.10)',
  },
  typography: {
    fontFamily: 'var(--font-manrope), system-ui, sans-serif',
    h1: { fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' },
    h2: { fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @keyframes sheetIn {
          from { transform: translateY(101%); }
          to   { transform: translateY(0); }
        }
        @keyframes scrimIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        *, *::before, *::after { box-sizing: border-box; }
        body { background-color: #F4F5F3; margin: 0; }
      `,
    },
  },
});

export default theme;
```

- [ ] **Step 6: Створи `src/app/providers.tsx`**

```tsx
'use client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/theme/theme';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
```

- [ ] **Step 7: Заміни `src/app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Providers from './providers';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '7 СОРОК — Заморожені напівфабрикати',
  description: 'Каталог заморожених напівфабрикатів ручної роботи',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={manrope.variable}>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
```

(SiteHeader та BottomNav додамо в Task 4 після створення компонентів.)

- [ ] **Step 8: Перевір TypeScript**

```bash
npx tsc --noEmit
```

Очікуваний результат: 0 помилок.

- [ ] **Step 9: Запусти dev і перевір**

```bash
npm run dev
```

Відкрий `http://localhost:3000` — має завантажитись порожня сторінка з фоном `#F4F5F3` і шрифтом Manrope.

- [ ] **Step 10: Commit**

```bash
git add src/theme/ src/app/providers.tsx src/app/layout.tsx public/logo-7sorok.png
git commit -m "feat: add MUI theme, Providers, Manrope font"
```

---

## Task 2: Дані та базові примітиви

**Files:**
- Create: `src/lib/products.ts`
- Create: `src/components/Photo.tsx`
- Create: `src/components/BrandMark.tsx`

- [ ] **Step 1: Створи `src/lib/products.ts`**

Скопіюй точно з еталону (всі 12 товарів):

```typescript
export type Product = {
  id: string;
  name: string;
  short: string;
  ingredients: string;
  weight: number;
  kcal: number;
  p: number;
  f: number;
  c: number;
};

export const BRAND = {
  name: '7 СОРОК',
  tagline: 'Заморожені напівфабрикати',
  logo: '/logo-7sorok.png',
};

export const PRODUCTS: Product[] = [
  { id: 'var-kartoplya', name: 'Вареники з картоплею та грибами', short: 'вареники · картопля', ingredients: 'Борошно пшеничне, вода, картопля, печериці, цибуля смажена, олія соняшникова, сіль, перець чорний.', weight: 450, kcal: 175, p: 4.8, f: 4.2, c: 29 },
  { id: 'var-vyshnya', name: 'Вареники з вишнею', short: 'вареники · вишня', ingredients: 'Борошно пшеничне, вода, вишня заморожена, цукор, крохмаль кукурудзяний, сіль.', weight: 400, kcal: 215, p: 4.2, f: 2.8, c: 44 },
  { id: 'var-syr', name: 'Вареники з сиром', short: 'вареники · сир', ingredients: 'Борошно пшеничне, вода, сир кисломолочний 9%, цукор, яйце, ванілін, сіль.', weight: 400, kcal: 248, p: 11, f: 7, c: 36 },
  { id: 'pelmeni-dom', name: 'Пельмені «Домашні»', short: 'пельмені · мікс', ingredients: 'Борошно пшеничне, вода, свинина, яловичина, цибуля, яйце, сіль, перець чорний, перець білий.', weight: 500, kcal: 275, p: 12, f: 14, c: 24 },
  { id: 'pelmeni-kurka', name: 'Пельмені з куркою', short: 'пельмені · курка', ingredients: 'Борошно пшеничне, вода, філе куряче, цибуля, яйце, сіль, перець чорний, зелень.', weight: 500, kcal: 248, p: 13, f: 9, c: 27 },
  { id: 'khinkali', name: 'Хінкалі з телятиною', short: 'хінкалі · телятина', ingredients: 'Борошно пшеничне, вода, телятина, цибуля, часник, кінза, зіра, сіль, перець чорний.', weight: 500, kcal: 235, p: 11, f: 8, c: 28 },
  { id: 'chebureky', name: 'Чебуреки з м\'ясом', short: 'чебуреки · м\'ясо', ingredients: 'Борошно пшеничне, вода, свинина, яловичина, цибуля, олія соняшникова, сіль, перець чорний.', weight: 400, kcal: 268, p: 9, f: 13, c: 28 },
  { id: 'mlyntsi', name: 'Млинці з м\'ясом', short: 'млинці · м\'ясо', ingredients: 'Борошно пшеничне, молоко, яйце, яловичина відварна, цибуля смажена, олія, цукор, сіль.', weight: 360, kcal: 215, p: 9, f: 8, c: 26 },
  { id: 'nalysnyky', name: 'Налисники з сиром', short: 'налисники · сир', ingredients: 'Борошно пшеничне, молоко, яйце, сир кисломолочний 9%, цукор, родзинки, вершкове масло, сіль.', weight: 360, kcal: 232, p: 8, f: 9, c: 30 },
  { id: 'holubtsi', name: 'Голубці з м\'ясом та рисом', short: 'голубці · м\'ясо', ingredients: 'Капуста білокачанна, свинина, рис, цибуля, морква, томатна паста, олія, сіль, перець.', weight: 800, kcal: 142, p: 6, f: 7, c: 14 },
  { id: 'deruny', name: 'Деруни картопляні', short: 'деруни · картопля', ingredients: 'Картопля, борошно пшеничне, яйце, цибуля, олія соняшникова, сіль, перець чорний.', weight: 400, kcal: 196, p: 3.5, f: 9, c: 26 },
  { id: 'syrnyky', name: 'Сирники заморожені', short: 'сирники · сир', ingredients: 'Сир кисломолочний 9%, борошно пшеничне, яйце, цукор, манна крупа, ванілін, сіль.', weight: 300, kcal: 212, p: 12, f: 6, c: 28 },
];

export const PH_TINTS: [string, string][] = [
  ['#E9ECF1', '#D6DCE6'],
  ['#EAEDF1', '#D9DEE7'],
  ['#EBEEF2', '#DBE0E9'],
  ['#E8EBF0', '#D4DAE4'],
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function productIndex(id: string): number {
  return PRODUCTS.findIndex((p) => p.id === id);
}
```

- [ ] **Step 2: Створи `src/components/Photo.tsx`**

```tsx
import Box from '@mui/material/Box';
import { PH_TINTS } from '@/lib/products';

export default function Photo({
  idx,
  radius = 16,
  label,
}: {
  idx: number;
  radius?: number;
  label?: string;
}) {
  const [a, b] = PH_TINTS[idx % PH_TINTS.length];
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        flexShrink: 0,
        overflow: 'hidden',
        borderRadius: `${radius}px`,
        background: `linear-gradient(135deg, ${a}, ${b})`,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          opacity: 0.5,
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,255,255,0.45) 0 1px, transparent 1px 9px)',
        }}
      />
      {label && (
        <Box
          component="span"
          sx={{
            position: 'absolute',
            bottom: '7px',
            left: '8px',
            right: '8px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontFamily: 'monospace',
            fontSize: '8.5px',
            letterSpacing: '0.2px',
            color: 'rgba(64,72,86,0.55)',
            textTransform: 'lowercase',
          }}
        >
          {label}
        </Box>
      )}
    </Box>
  );
}
```

- [ ] **Step 3: Створи `src/components/BrandMark.tsx`**

```tsx
import Box from '@mui/material/Box';

export default function BrandMark({ h = 92 }: { h?: number }) {
  return (
    <Box
      component="img"
      src="/logo-7sorok.png"
      alt="7 СОРОК"
      sx={{ height: h, width: 'auto', display: 'block' }}
    />
  );
}
```

- [ ] **Step 4: Перевір TypeScript**

```bash
npx tsc --noEmit
```

Очікуваний результат: 0 помилок.

- [ ] **Step 5: Commit**

```bash
git add src/lib/ src/components/Photo.tsx src/components/BrandMark.tsx
git commit -m "feat: add products data, Photo and BrandMark components"
```

---

## Task 3: ProductCard

**Files:**
- Create: `src/components/ProductCard.tsx`
- Modify: `src/app/page.tsx` (тимчасово — показати картки)

- [ ] **Step 1: Створи `src/components/ProductCard.tsx`**

```tsx
'use client';
import ButtonBase from '@mui/material/ButtonBase';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Photo from './Photo';
import type { Product } from '@/lib/products';
import { SHADOWS } from '@/theme/shadows';

export default function ProductCard({
  product,
  idx,
  onOpen,
}: {
  product: Product;
  idx: number;
  onOpen: () => void;
}) {
  return (
    <ButtonBase
      onClick={onOpen}
      sx={{
        display: 'flex',
        gap: '14px',
        alignItems: 'center',
        width: '100%',
        bgcolor: 'background.paper',
        borderRadius: '22px',
        p: '12px',
        textAlign: 'left',
        boxShadow: SHADOWS.card,
        transition: 'transform .15s ease',
        '&:active': { transform: 'scale(0.985)' },
      }}
    >
      <Box sx={{ width: 88, height: 88, flexShrink: 0 }}>
        <Photo idx={idx} radius={16} label={product.short} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: '15.5px',
            fontWeight: 700,
            lineHeight: 1.18,
            color: 'text.primary',
          }}
        >
          {product.name}
        </Typography>
        <Typography
          sx={{
            fontSize: '11.5px',
            color: 'text.disabled',
            mt: '4px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {product.ingredients}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: '9px' }}>
          <Typography
            component="span"
            sx={{ fontSize: '13px', fontWeight: 700, color: 'text.primary' }}
          >
            {product.weight} г
          </Typography>
          <Box
            component="span"
            sx={{
              width: 3,
              height: 3,
              borderRadius: '50%',
              bgcolor: 'divider',
              flexShrink: 0,
            }}
          />
          <Typography
            component="span"
            sx={{
              fontSize: '13px',
              fontWeight: 700,
              color: 'primary.main',
              whiteSpace: 'nowrap',
            }}
          >
            {product.kcal} ккал
          </Typography>
        </Box>
      </Box>
    </ButtonBase>
  );
}
```

- [ ] **Step 2: Оновлюй `src/app/page.tsx` тимчасово для перевірки**

```tsx
import Box from '@mui/material/Box';
import ProductCardDemo from './_demo';

export default function HomePage() {
  return <ProductCardDemo />;
}
```

Створи `src/app/_demo.tsx`:

```tsx
'use client';
import Box from '@mui/material/Box';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/lib/products';

export default function ProductCardDemo() {
  return (
    <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: 420 }}>
      {PRODUCTS.slice(0, 3).map((p, i) => (
        <ProductCard key={p.id} product={p} idx={i} onOpen={() => alert(p.name)} />
      ))}
    </Box>
  );
}
```

- [ ] **Step 3: Перевір візуально**

```bash
npm run dev
```

Відкрий `http://localhost:3000` — мають бути 3 картки з градієнт-плейсхолдером, назвою, інгредієнтами, вагою і ккал.

- [ ] **Step 4: Прибери demo файли**

Видали `src/app/_demo.tsx` і постав `src/app/page.tsx` назад:

```tsx
export default function HomePage() {
  return null;
}
```

- [ ] **Step 5: Перевір TypeScript**

```bash
npx tsc --noEmit
```

- [ ] **Step 6: Commit**

```bash
git add src/components/ProductCard.tsx src/app/page.tsx
git commit -m "feat: add ProductCard component"
```

---

## Task 4: Навігація — BottomNav + SiteHeader + layout

**Files:**
- Create: `src/components/BottomNav.tsx`
- Create: `src/components/SiteHeader.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Створи `src/components/BottomNav.tsx`**

```tsx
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
```

- [ ] **Step 2: Створи `src/components/SiteHeader.tsx`**

```tsx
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
```

- [ ] **Step 3: Оновлюй `src/app/layout.tsx` — додай навігацію**

```tsx
import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import Providers from './providers';
import SiteHeader from '@/components/SiteHeader';
import BottomNav from '@/components/BottomNav';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '7 СОРОК — Заморожені напівфабрикати',
  description: 'Каталог заморожених напівфабрикатів ручної роботи',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={manrope.variable}>
      <body>
        <Providers>
          <SiteHeader />
          <main>{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Перевір TypeScript і запусти**

```bash
npx tsc --noEmit
npm run dev
```

На мобільній ширині (<640px) — нижня навігація з 3 пунктів. На ≥640px — верхня панель з логотипом і посиланнями. Перевір обидва стани (DevTools → responsive).

- [ ] **Step 5: Commit**

```bash
git add src/components/BottomNav.tsx src/components/SiteHeader.tsx src/app/layout.tsx
git commit -m "feat: add BottomNav and SiteHeader with responsive behavior"
```

---

## Task 5: Catalog — головна сторінка

**Files:**
- Create: `src/components/Catalog.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Створи `src/components/Catalog.tsx`**

```tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { PRODUCTS, BRAND, getProduct, type Product } from '@/lib/products';
import BrandMark from './BrandMark';
import ProductCard from './ProductCard';

export default function Catalog({ initialOpenId }: { initialOpenId?: string }) {
  const router = useRouter();
  const initial = initialOpenId ? (getProduct(initialOpenId) ?? null) : null;
  const [selected, setSelected] = useState<Product | null>(initial);
  const [scanned, setScanned] = useState(Boolean(initial));

  const open = (p: Product) => {
    setScanned(false);
    setSelected(p);
  };

  const close = () => {
    setSelected(null);
    if (initialOpenId) router.replace('/');
  };

  return (
    <>
      {/* Мобільний хедер */}
      <Box
        sx={{
          display: { xs: 'flex', sm: 'none' },
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          px: 2.5,
          pt: '56px',
          pb: 2,
        }}
      >
        <BrandMark h={92} />
        <Typography
          variant="h1"
          sx={{
            mt: '14px',
            fontSize: '23px',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.4px',
            color: 'text.primary',
          }}
        >
          {BRAND.tagline}
        </Typography>
        <Typography sx={{ mt: '7px', fontSize: '13px', color: 'text.disabled' }}>
          {PRODUCTS.length} позицій · значення на 100 г
        </Typography>
      </Box>

      {/* Десктопний герой */}
      <Box
        sx={{
          display: { xs: 'none', sm: 'block' },
          maxWidth: 1100,
          width: '100%',
          mx: 'auto',
          px: 3,
          pt: 6,
          pb: 3.5,
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: '40px',
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: '-1px',
            color: 'text.primary',
          }}
        >
          {BRAND.tagline}
        </Typography>
        <Typography sx={{ mt: '10px', fontSize: '15px', color: 'text.disabled' }}>
          {PRODUCTS.length} позицій · значення на 100 г
        </Typography>
      </Box>

      {/* Сітка карток */}
      <Box
        sx={{
          maxWidth: 1100,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          pb: { xs: '100px', sm: 8 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr' },
          gap: { xs: '12px', sm: '16px' },
        }}
      >
        {PRODUCTS.map((p, i) => (
          <ProductCard key={p.id} product={p} idx={i} onOpen={() => open(p)} />
        ))}
      </Box>

      {/* ProductSheet буде тут після Task 6 */}
      {selected && (
        <Box sx={{ display: 'none' }} aria-hidden>
          {/* placeholder — замінити на <ProductSheet> в Task 6 */}
        </Box>
      )}
    </>
  );
}
```

- [ ] **Step 2: Оновлюй `src/app/page.tsx`**

```tsx
import Catalog from '@/components/Catalog';

export default function HomePage() {
  return <Catalog />;
}
```

- [ ] **Step 3: Перевір TypeScript і запусти**

```bash
npx tsc --noEmit
npm run dev
```

Перевір:
- Мобіл: великий логотип зверху, список карток в 1 колонку, нижня навігація
- Таблет (640–1024px): AppBar зверху, сітка 2 колонки, без нижньої навігації
- Десктоп (≥1024px): великий заголовок зліва, сітка 3 колонки

- [ ] **Step 4: Commit**

```bash
git add src/components/Catalog.tsx src/app/page.tsx
git commit -m "feat: add Catalog page with responsive grid"
```

---

## Task 6: ProductSheet — Drawer + Dialog

**Files:**
- Create: `src/components/ProductSheet.tsx`
- Modify: `src/components/Catalog.tsx` (підключити ProductSheet)

- [ ] **Step 1: Створи `src/components/ProductSheet.tsx`**

```tsx
'use client';
import Drawer from '@mui/material/Drawer';
import Dialog from '@mui/material/Dialog';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import { useTheme, useMediaQuery } from '@mui/material';
import type { Product } from '@/lib/products';
import { productIndex } from '@/lib/products';
import Photo from './Photo';
import { SHADOWS } from '@/theme/shadows';

function Macro({ k, v, accent }: { k: string; v: string | number; accent?: boolean }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
      <Typography
        component="span"
        sx={{
          fontSize: '14px',
          fontWeight: 700,
          lineHeight: 1,
          color: accent ? 'primary.dark' : 'text.primary',
        }}
      >
        {v}
      </Typography>
      <Typography
        component="span"
        sx={{
          fontSize: '9.5px',
          letterSpacing: '0.3px',
          color: 'text.disabled',
          textTransform: 'uppercase',
        }}
      >
        {k}
      </Typography>
    </Box>
  );
}

function SheetContent({
  product,
  scanned,
  onClose,
  isDialog,
}: {
  product: Product;
  scanned?: boolean;
  onClose: () => void;
  isDialog?: boolean;
}) {
  const idx = productIndex(product.id);
  return (
    <>
      {/* Grabber — тільки на мобілі/таблеті */}
      {!isDialog && (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            pt: '10px',
            position: 'sticky',
            top: 0,
            bgcolor: 'background.default',
            zIndex: 2,
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 5,
              borderRadius: '9px',
              bgcolor: 'rgba(22,24,29,0.18)',
            }}
          />
        </Box>
      )}

      <Box sx={{ px: '20px', pt: '14px' }}>
        <Box sx={{ width: '100%', height: 196 }}>
          <Photo idx={idx} radius={20} label={product.short} />
        </Box>
      </Box>

      <Box sx={{ px: '20px', pt: '18px', pb: '30px' }}>
        {scanned && (
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              mb: '11px',
              bgcolor: 'primary.light',
              color: 'primary.dark',
              borderRadius: '9px',
              py: '6px',
              pl: '9px',
              pr: '11px',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            <Box
              component="svg"
              sx={{ display: 'block', flexShrink: 0 }}
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </Box>
            Відскановано з упаковки
          </Box>
        )}

        <Typography
          variant="h2"
          sx={{
            m: 0,
            fontSize: '23px',
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.4px',
            color: 'text.primary',
          }}
        >
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '10px', mt: 1 }}>
          <Typography component="span" sx={{ fontSize: '15px', fontWeight: 700, color: 'text.primary' }}>
            {product.weight} г
          </Typography>
          <Typography component="span" sx={{ fontSize: '13px', color: 'text.disabled' }}>
            вага упаковки
          </Typography>
        </Box>

        {/* Харчова цінність */}
        <Box
          sx={{
            mt: '18px',
            bgcolor: 'background.paper',
            borderRadius: '18px',
            px: '14px',
            py: 2,
            boxShadow: SHADOWS.nutri,
          }}
        >
          <Typography
            sx={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.6px',
              color: 'text.disabled',
              textTransform: 'uppercase',
              textAlign: 'center',
              mb: '13px',
            }}
          >
            Харчова цінність · 100 г
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
            <Macro k="ккал" v={product.kcal} accent />
            <Box sx={{ width: 1, height: 30, bgcolor: 'divider' }} />
            <Macro k="білки" v={`${product.p} г`} />
            <Macro k="жири" v={`${product.f} г`} />
            <Macro k="вугл." v={`${product.c} г`} />
          </Box>
        </Box>

        {/* Склад */}
        <Box sx={{ mt: '20px' }}>
          <Typography
            sx={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.6px',
              color: 'text.disabled',
              textTransform: 'uppercase',
              mb: 1,
            }}
          >
            Склад
          </Typography>
          <Typography
            sx={{
              m: 0,
              fontSize: '14.5px',
              lineHeight: 1.55,
              color: 'text.secondary',
              textWrap: 'pretty',
            }}
          >
            {product.ingredients}
          </Typography>
        </Box>

        <Typography sx={{ mt: '14px', fontSize: '12px', lineHeight: 1.5, color: 'text.disabled' }}>
          Зберігати при −18 °C. Не заморожувати повторно.
        </Typography>

        <ButtonBase
          onClick={onClose}
          sx={{
            mt: '22px',
            width: '100%',
            py: '15px',
            bgcolor: 'primary.main',
            color: '#fff',
            borderRadius: '15px',
            fontSize: '16px',
            fontWeight: 700,
            textAlign: 'center',
            '&:hover': { bgcolor: 'primary.dark' },
          }}
        >
          Закрити
        </ButtonBase>
      </Box>
    </>
  );
}

export default function ProductSheet({
  product,
  scanned,
  onClose,
}: {
  product: Product;
  scanned?: boolean;
  onClose: () => void;
}) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  if (isDesktop) {
    return (
      <Dialog
        open
        onClose={onClose}
        maxWidth={false}
        PaperProps={{
          sx: {
            borderRadius: '24px',
            width: 460,
            maxHeight: '88vh',
            bgcolor: 'background.default',
            overflowY: 'auto',
          },
        }}
        slotProps={{
          backdrop: {
            sx: {
              bgcolor: 'rgba(20,22,28,0.42)',
              backdropFilter: 'blur(2px)',
            },
          },
        }}
      >
        <SheetContent product={product} scanned={scanned} onClose={onClose} isDialog />
      </Dialog>
    );
  }

  return (
    <Drawer
      anchor="bottom"
      open
      onClose={onClose}
      transitionDuration={{ enter: 320, exit: 260 }}
      PaperProps={{
        sx: {
          borderRadius: '28px 28px 0 0',
          maxHeight: '90%',
          bgcolor: 'background.default',
          boxShadow: SHADOWS.sheet,
          overflowY: 'auto',
          overscrollBehavior: 'contain',
        },
      }}
      slotProps={{
        backdrop: {
          sx: {
            bgcolor: 'rgba(20,22,28,0.42)',
            backdropFilter: 'blur(2px)',
          },
        },
      }}
    >
      <SheetContent product={product} scanned={scanned} onClose={onClose} />
    </Drawer>
  );
}
```

- [ ] **Step 2: Підключи ProductSheet у `src/components/Catalog.tsx`**

Замінить у `Catalog.tsx` рядки з `{/* ProductSheet буде тут після Task 6 */}`:

```tsx
// Додати імпорт на початку файлу:
import ProductSheet from './ProductSheet';

// Замінити placeholder блок:
{selected && (
  <ProductSheet product={selected} scanned={scanned} onClose={close} />
)}
```

- [ ] **Step 3: Перевір TypeScript і запусти**

```bash
npx tsc --noEmit
npm run dev
```

Перевір:
- Мобіл: клік на картку → bottom sheet виїжджає знизу, grabber зверху, контент, кнопка «Закрити»
- Десктоп: клік на картку → Dialog по центру без grabber
- Закрити: клік на кнопку або backdrop

- [ ] **Step 4: Commit**

```bash
git add src/components/ProductSheet.tsx src/components/Catalog.tsx
git commit -m "feat: add ProductSheet with Drawer (mobile) and Dialog (desktop)"
```

---

## Task 7: Сторінка «Про нас»

**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: Створи `src/app/about/page.tsx`**

```tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import BrandMark from '@/components/BrandMark';

const FEATURES: [string, string][] = [
  ['Ручне ліплення', 'Кожен виріб формуємо вручну за домашніми рецептами.'],
  ['Без консервантів', 'Лише свіжі продукти від перевірених українських фермерів.'],
  ['Шокова заморозка', 'Заморожуємо одразу після приготування при −18 °C.'],
];

export default function AboutPage() {
  return (
    <Box sx={{ maxWidth: 680, width: '100%', mx: 'auto' }}>
      <Box
        sx={{
          px: { xs: '22px', sm: '32px' },
          pt: { xs: 6, sm: 6 },
          pb: 0.5,
        }}
      >
        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
          <BrandMark h={50} />
        </Box>
        <Typography
          variant="h1"
          sx={{
            mt: { xs: 2, sm: 0 },
            fontSize: { xs: '27px', sm: '40px' },
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: { xs: '-0.6px', sm: '-1px' },
            color: 'text.primary',
          }}
        >
          Про нас
        </Typography>
      </Box>
      <Box
        sx={{
          px: { xs: '22px', sm: '32px' },
          pt: '14px',
          pb: { xs: '100px', sm: 5 },
        }}
      >
        <Typography
          sx={{
            m: 0,
            fontSize: '15.5px',
            lineHeight: 1.6,
            color: 'text.secondary',
          }}
        >
          <Box component="b" sx={{ color: 'text.primary' }}>
            7 СОРОК
          </Box>{' '}
          — сімейне виробництво заморожених напівфабрикатів. Готуємо так, як удома: зі свіжих
          продуктів, без поспіху й без зайвого.
        </Typography>
        <Typography
          sx={{
            mt: '14px',
            fontSize: '15.5px',
            lineHeight: 1.6,
            color: 'text.secondary',
          }}
        >
          Швидке заморожування одразу після приготування зберігає смак, текстуру й користь —
          залишається лише зварити та подати.
        </Typography>
        <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {FEATURES.map(([t, d]) => (
            <Box key={t} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '2px',
                  bgcolor: 'primary.main',
                  transform: 'rotate(45deg)',
                  mt: '5px',
                  flexShrink: 0,
                }}
              />
              <Box>
                <Typography sx={{ fontSize: '15px', fontWeight: 700, color: 'text.primary' }}>
                  {t}
                </Typography>
                <Typography
                  sx={{ fontSize: '13.5px', color: 'text.disabled', mt: '2px', lineHeight: 1.45 }}
                >
                  {d}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
```

- [ ] **Step 2: Перевір TypeScript і запусти**

```bash
npx tsc --noEmit
npm run dev
```

Перейди на `http://localhost:3000/about` — лого (мобіл), заголовок, 2 абзаци, 3 переваги з ромбами.

- [ ] **Step 3: Commit**

```bash
git add src/app/about/
git commit -m "feat: add About page"
```

---

## Task 8: Сторінка «Контакти»

**Files:**
- Create: `src/app/contacts/page.tsx`

- [ ] **Step 1: Створи `src/app/contacts/page.tsx`**

```tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import BrandMark from '@/components/BrandMark';
import { SHADOWS } from '@/theme/shadows';

const ROWS: [string, string][] = [
  ['Телефон', '+38 (067) 000-00-00'],
  ['Email', 'hello@7sorok.ua'],
  ['Адреса', 'м. Київ, вул. Морозна, 12'],
  ['Графік', 'Пн–Нд · 09:00–21:00'],
  ['Instagram', '@7sorok.food'],
];

export default function ContactsPage() {
  return (
    <Box sx={{ maxWidth: 680, width: '100%', mx: 'auto' }}>
      <Box
        sx={{
          px: { xs: '22px', sm: '32px' },
          pt: { xs: 6, sm: 6 },
          pb: 0.5,
        }}
      >
        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
          <BrandMark h={50} />
        </Box>
        <Typography
          variant="h1"
          sx={{
            mt: { xs: 2, sm: 0 },
            fontSize: { xs: '27px', sm: '40px' },
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: { xs: '-0.6px', sm: '-1px' },
            color: 'text.primary',
          }}
        >
          Контакти
        </Typography>
      </Box>
      <Box
        sx={{
          px: { xs: '22px', sm: '32px' },
          pt: 2,
          pb: { xs: '100px', sm: 5 },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            borderRadius: '18px',
            overflow: 'hidden',
            boxShadow: SHADOWS.nutri,
          }}
        >
          {ROWS.map(([k, v], i) => (
            <Box
              key={k}
              sx={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 1.5,
                px: 2,
                py: '14px',
                borderTop: i ? '1px solid' : 'none',
                borderColor: 'divider',
              }}
            >
              <Typography
                component="span"
                sx={{ fontSize: '13px', color: 'text.disabled', flexShrink: 0 }}
              >
                {k}
              </Typography>
              <Typography
                component="span"
                sx={{ fontSize: '14.5px', fontWeight: 600, color: 'text.primary', textAlign: 'right' }}
              >
                {v}
              </Typography>
            </Box>
          ))}
        </Paper>
        <Typography
          sx={{ mx: '2px', mt: '14px', fontSize: '12px', lineHeight: 1.5, color: 'text.disabled' }}
        >
          Демо-дані — замініть на ваші реальні контакти.
        </Typography>
      </Box>
    </Box>
  );
}
```

- [ ] **Step 2: Перевір TypeScript і запусти**

```bash
npx tsc --noEmit
npm run dev
```

Перейди на `http://localhost:3000/contacts` — лого (мобіл), заголовок, картка з 5 рядками контактів.

- [ ] **Step 3: Commit**

```bash
git add src/app/contacts/
git commit -m "feat: add Contacts page"
```

---

## Task 9: QR маршрут `/product/[id]`

**Files:**
- Create: `src/app/product/[id]/page.tsx`

- [ ] **Step 1: Створи `src/app/product/[id]/page.tsx`**

```tsx
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Catalog from '@/components/Catalog';
import { PRODUCTS, getProduct } from '@/lib/products';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: 'Товар не знайдено — 7 СОРОК' };
  return {
    title: `${product.name} — 7 СОРОК`,
    description: `${product.weight} г · ${product.kcal} ккал / 100 г. Склад: ${product.ingredients}`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return <Catalog initialOpenId={id} />;
}
```

- [ ] **Step 2: Перевір TypeScript**

```bash
npx tsc --noEmit
```

- [ ] **Step 3: Перевір QR-сценарій**

```bash
npm run dev
```

Відкрий `http://localhost:3000/product/pelmeni-dom` — каталог повинен завантажитись і **одразу відкритися поп-ап** «Пельмені «Домашні»» з плашкою «Відскановано з упаковки». Закриття → URL змінюється на `/`.

Перевір ще один продукт: `http://localhost:3000/product/var-vyshnya`.

- [ ] **Step 4: Перевір 404**

Відкрий `http://localhost:3000/product/nonexistent` — повинна показатись сторінка 404.

- [ ] **Step 5: Commit**

```bash
git add src/app/product/
git commit -m "feat: add QR product route with generateStaticParams and scanned badge"
```

---

## Фінальна перевірка

- [ ] Запусти `npx tsc --noEmit` — 0 помилок
- [ ] Відкрий `http://localhost:3000` і перевір всі breakpoints у DevTools (390px / 768px / 1280px)
- [ ] Перевір навігацію: Каталог → Про нас → Контакти → назад
- [ ] Перевір QR-сценарій: `/product/pelmeni-dom`
- [ ] Перевір що BottomNav не показується на ≥640px і SiteHeader не показується на <640px
