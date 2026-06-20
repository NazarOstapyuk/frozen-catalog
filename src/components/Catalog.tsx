'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { PRODUCTS, BRAND, getProduct, type Product } from '@/lib/products';
import BrandMark from './BrandMark';
import ProductCard from './ProductCard';
import ProductSheet from './ProductSheet';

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
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(6, 1fr)' },
          gap: { xs: '12px', sm: '16px' },
        }}
      >
        {PRODUCTS.map((p, i) => (
          <ProductCard key={p.id} product={p} idx={i} onOpen={() => open(p)} />
        ))}
      </Box>

      {selected && (
        <ProductSheet product={selected} scanned={scanned} onClose={close} />
      )}
    </>
  );
}
