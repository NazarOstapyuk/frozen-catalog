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
      <Typography component="span" sx={{ fontSize: '14px', fontWeight: 700, lineHeight: 1, color: accent ? 'primary.dark' : 'text.primary' }}>
        {v}
      </Typography>
      <Typography component="span" sx={{ fontSize: '9.5px', letterSpacing: '0.3px', color: 'text.disabled', textTransform: 'uppercase' }}>
        {k}
      </Typography>
    </Box>
  );
}

function SheetContent({ product, scanned, onClose, isDialog }: { product: Product; scanned?: boolean; onClose: () => void; isDialog?: boolean }) {
  const idx = productIndex(product.id);
  return (
    <>
      {!isDialog && (
        <Box sx={{ display: 'flex', justifyContent: 'center', pt: '10px', position: 'sticky', top: 0, bgcolor: 'background.default', zIndex: 2 }}>
          <Box sx={{ width: 38, height: 5, borderRadius: '9px', bgcolor: 'rgba(22,24,29,0.18)' }} />
        </Box>
      )}

      <Box sx={{ px: '20px', pt: isDialog ? '10px' : '14px' }}>
        <Box sx={{ width: '100%', height: isDialog ? 148 : 196 }}>
          <Photo idx={idx} radius={20} label={product.short} />
        </Box>
      </Box>

      <Box sx={{ px: '20px', pt: isDialog ? '12px' : '18px', pb: isDialog ? '20px' : '30px' }}>
        {scanned && (
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: '7px', mb: '11px', bgcolor: 'primary.light', color: 'primary.dark', borderRadius: '9px', py: '6px', pl: '9px', pr: '11px', fontSize: '12px', fontWeight: 700 }}>
            <Box component="svg" sx={{ display: 'block', flexShrink: 0 }} width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
            </Box>
            Відскановано з упаковки
          </Box>
        )}

        <Typography variant="h2" sx={{ m: 0, fontSize: '23px', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.4px', color: 'text.primary' }}>
          {product.name}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '10px', mt: 1 }}>
          <Typography component="span" sx={{ fontSize: '15px', fontWeight: 700, color: 'text.primary' }}>{product.weight} г</Typography>
          <Typography component="span" sx={{ fontSize: '13px', color: 'text.disabled' }}>вага упаковки</Typography>
        </Box>

        <Box sx={{ mt: '18px', bgcolor: 'background.paper', borderRadius: '18px', px: '14px', py: 2, boxShadow: SHADOWS.nutri }}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.6px', color: 'text.disabled', textTransform: 'uppercase', textAlign: 'center', mb: '13px' }}>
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

        <Box sx={{ mt: '20px' }}>
          <Typography sx={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.6px', color: 'text.disabled', textTransform: 'uppercase', mb: 1 }}>
            Склад
          </Typography>
          <Typography sx={{ m: 0, fontSize: '14.5px', lineHeight: 1.55, color: 'text.secondary' }}>
            {product.ingredients}
          </Typography>
        </Box>

        <Typography sx={{ mt: '14px', fontSize: '12px', lineHeight: 1.5, color: 'text.disabled' }}>
          Зберігати при −18 °C. Не заморожувати повторно.
        </Typography>

        <ButtonBase onClick={onClose} sx={{ mt: '22px', width: '100%', py: '15px', bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: '15px', fontSize: '16px', fontWeight: 700, textAlign: 'center', '&:hover': { bgcolor: 'primary.dark' } }}>
          Закрити
        </ButtonBase>
      </Box>
    </>
  );
}

export default function ProductSheet({ product, scanned, onClose }: { product: Product; scanned?: boolean; onClose: () => void }) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  if (isDesktop) {
    return (
      <Dialog
        open
        onClose={onClose}
        maxWidth={false}
        slotProps={{ paper: { sx: { borderRadius: '24px', width: 460, bgcolor: 'background.default' } }, backdrop: { sx: { bgcolor: 'rgba(20,22,28,0.42)', backdropFilter: 'blur(2px)' } } }}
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
      slotProps={{ paper: { sx: { borderRadius: '28px 28px 0 0', maxHeight: '90%', bgcolor: 'background.default', boxShadow: SHADOWS.sheet, overflowY: 'auto', overscrollBehavior: 'contain' } }, backdrop: { sx: { bgcolor: 'rgba(20,22,28,0.42)', backdropFilter: 'blur(2px)' } } }}
    >
      <SheetContent product={product} scanned={scanned} onClose={onClose} />
    </Drawer>
  );
}
