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
        flexDirection: { xs: 'row', md: 'column' },
        gap: { xs: '14px', md: 0 },
        alignItems: { xs: 'center', md: 'stretch' },
        width: '100%',
        bgcolor: 'background.paper',
        borderRadius: '22px',
        overflow: 'hidden',
        p: { xs: '12px', md: 0 },
        textAlign: 'left',
        boxShadow: SHADOWS.card,
        transition: 'transform .15s ease',
        '&:active': { transform: 'scale(0.985)' },
      }}
    >
      <Box
        sx={{
          width: { xs: 88, md: '100%' },
          height: { xs: 88, md: 130 },
          flexShrink: 0,
          borderRadius: { xs: '16px', md: 0 },
          overflow: 'hidden',
        }}
      >
        <Photo idx={idx} radius={0} label={product.short} />
      </Box>

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          p: { xs: 0, md: '9px 11px 12px' },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: '15.5px', md: '13px' },
            fontWeight: 700,
            lineHeight: 1.2,
            color: 'text.primary',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.name}
        </Typography>

        <Typography
          sx={{
            display: { xs: 'block', md: 'none' },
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

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: '6px', mt: { xs: '9px', md: '5px' } }}>
          <Typography
            component="span"
            sx={{ fontSize: { xs: '13px', md: '11.5px' }, fontWeight: 700, color: 'text.primary' }}
          >
            {product.weight} г
          </Typography>
          <Box
            component="span"
            sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: 'divider', flexShrink: 0 }}
          />
          <Typography
            component="span"
            sx={{
              fontSize: { xs: '13px', md: '11.5px' },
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
