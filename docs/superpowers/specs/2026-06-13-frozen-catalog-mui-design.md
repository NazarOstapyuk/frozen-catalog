# Spec: Каталог «7 СОРОК» — реалізація через MUI

**Дата:** 2026-06-13  
**Проект:** frozen-catalog (Next.js 16 App Router + TypeScript)  
**Дизайн-еталон:** `forAI/` — README.md + references/catalog-app.jsx

---

## Контекст

QR-каталог заморожених напівфабрикатів «7 СОРОК». Людина сканує QR на упаковці → сайт відкривається з активним поп-апом товару. Також є сторінки Каталог, Про нас, Контакти.

Дизайн із `forAI/` реалізовано на Tailwind. Поточний проект використовує **MUI** — цей spec описує адаптацію.

---

## Стек

- Next.js 16, App Router, TypeScript
- MUI v7 (`@mui/material`, `@emotion/react`, `@emotion/styled`)
- Шрифт: Manrope (next/font/google, subset latin+cyrillic)

---

## MUI тема (`src/theme/theme.ts`)

Кастомна тема через `createTheme`. Усі дизайн-токени в одному місці.

### Палітра

| Токен дизайну | Значення | MUI path |
|---|---|---|
| `bg` | `#F4F5F3` | `palette.background.default` |
| `card` | `#FFFFFF` | `palette.background.paper` |
| `ink` | `#16181D` | `palette.text.primary` |
| `sub` | `#5C6068` | `palette.text.secondary` |
| `faint` | `#9AA0A8` | `palette.text.disabled` |
| `accent` | `#1E40C0` | `palette.primary.main` |
| `accent.ink` | `#16319A` | `palette.primary.dark` |
| `accent.soft` | `#E7ECFB` | `palette.primary.light` |
| `hair` | `rgba(22,24,29,0.10)` | `palette.divider` |

### Breakpoints (кастомні)

```ts
breakpoints: { values: { xs: 0, sm: 640, md: 1024, lg: 1280, xl: 1536 } }
```

`sm=640` → перехід на 2 колонки + TopNav. `md=1024` → 3 колонки + Dialog.

### Типографіка

- `fontFamily`: `'Manrope', system-ui, sans-serif`
- Підключається через `next/font/google` як CSS змінна `--font-manrope`

### Тіні (кастомні)

- `shadow-card`: `0 1px 2px rgba(22,24,29,.04), 0 8px 22px -14px rgba(22,24,29,.22)`
- `shadow-sheet`: `0 -10px 40px rgba(22,24,29,.25)`
- `shadow-nutri`: `0 6px 20px -16px rgba(22,24,29,.4)`

### Keyframes

```css
@keyframes sheetIn {
  from { transform: translateY(101%); }
  to   { transform: translateY(0); }
}
@keyframes scrimIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

Додаються через `theme.components.MuiCssBaseline` в `globalStyles`.

---

## Адаптивний layout

| Breakpoint | Колонки карток | Навігація | ProductSheet |
|---|---|---|---|
| <640px (xs/sm) | 1 | `BottomNavigation` знизу | `Drawer` anchor=bottom |
| 640–1024px (md) | 2 | `AppBar` зверху | `Drawer` anchor=bottom |
| ≥1024px (lg+) | 3 | `AppBar` зверху | `Dialog` по центру |

Контейнер: `maxWidth` — `sm` на мобілі, `md` на таблеті, `lg` на десктопі.

---

## Компонентна архітектура

### `src/lib/products.ts`
Копія з `forAI/project/src/lib/products.ts`. Типи `Product`, масив `PRODUCTS` (12 позицій), `BRAND`, `PH_TINTS`, хелпери `getProduct` / `productIndex`.

### `src/theme/theme.ts`
`createTheme` з токенами палітри, Manrope, кастомними тінями, keyframes у globalStyles.

### `src/components/Photo.tsx`
Placeholder з `PH_TINTS`. Props: `idx`, `radius`, `label`. Реалізація: `Box` з `background: linear-gradient`. Коли будуть реальні фото — замінити на `next/image`.

### `src/components/BrandMark.tsx`
`<img src="/logo-7sorok.png">` в `Box`. Props: `height` (default 92px мобіл, 50px в AppBar).

### `src/components/ProductCard.tsx`
`ButtonBase` (styled). Layout: flex, gap 14px. Тінь `shadow-card`. Active: `scale(0.985)` через `&:active`. Структура: Photo 88×88 + текстовий блок (назва / інгредієнти / вага · ккал).

### `src/components/ProductSheet.tsx`
- **Мобіл/таблет (<1024px):** MUI `Drawer` anchor=bottom. `PaperProps.sx` — `borderRadius: '28px 28px 0 0'`, анімація через `transitionDuration` + кастомний `sx`. Grabber, фото 196px, плашка scanned, нутрієнти, склад, кнопка «Закрити».
- **Десктоп (≥1024px):** MUI `Dialog`. `PaperProps.sx` — `borderRadius: 28px`, `maxWidth: 480px`. Той самий контент.
- Scrim: вбудований в Drawer/Dialog. Backdrop blur 2px через `BackdropProps.sx`.

### `src/components/Catalog.tsx`
Client component. Стан: `selected: Product | null`, `scanned: boolean`. Props: `initialOpenId?: string`. MUI `Grid` container з responsive `columns` (1/2/3). Рендерить `ProductCard` + `ProductSheet`.

### `src/components/SiteHeader.tsx`
Мобільний хедер каталогу: `Box` по центру, `BrandMark` h=92, підзаголовок Manrope 800 23px, лічильник 13px faint. `paddingTop: '56px'` (status bar).

### `src/components/TopNav.tsx`
`AppBar` (position=sticky, color=inherit, elevation=0) + `Toolbar`. Зліва: `BrandMark` h=50. Справа: три `Link`-и. Активний: `color: accent.ink`, `fontWeight: 700`, підкреслення. Показується від `sm` breakpoint (MUI `sx={{ display: { xs: 'none', sm: 'flex' } }}`).

### `src/components/BottomNav.tsx`
MUI `BottomNavigation` + `BottomNavigationAction`. Sticky bottom, `backdropFilter: blur(12px)`. Показується тільки на `xs` (`display: { xs: 'flex', sm: 'none' }`). Активна вкладка: крапка 5px accent зверху + текст accent.ink 700.

---

## Маршрути

| URL | Файл | Поведінка |
|---|---|---|
| `/` | `app/page.tsx` | `<Catalog />` |
| `/product/[id]` | `app/product/[id]/page.tsx` | `<Catalog initialOpenId={id} />` + `generateStaticParams` + `generateMetadata` |
| `/about` | `app/about/page.tsx` | TopNav/BottomNav + контент |
| `/contacts` | `app/contacts/page.tsx` | TopNav/BottomNav + контент |

`app/layout.tsx`: `ThemeProvider` + `CssBaseline` + Manrope шрифт.

---

## Порядок реалізації

1. **Setup** — встановити MUI, створити `theme.ts`, підключити в `layout.tsx`, скопіювати логотип
2. **Дані** — `lib/products.ts`
3. **Примітиви** — `Photo`, `BrandMark`
4. **ProductCard** — картка «М'які картки»
5. **Навігація** — `BottomNav` (мобіл) + `TopNav` (таблет/десктоп)
6. **SiteHeader** + сторінка каталогу `/`
7. **ProductSheet** — Drawer/Dialog
8. **Сторінки** — `/about`, `/contacts`
9. **QR маршрут** — `/product/[id]`

---

## Асети

- `public/logo-7sorok.png` — скопіювати з `forAI/project/public/logo-7sorok.png`
- Фото товарів — поки placeholder `Photo.tsx`. Поле `image` в `Product` додати пізніше.
