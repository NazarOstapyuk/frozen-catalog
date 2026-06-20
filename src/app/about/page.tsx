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
      <Box sx={{ px: { xs: '22px', sm: '32px' }, pt: { xs: 6, sm: 6 }, pb: 0.5 }}>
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
      <Box sx={{ px: { xs: '22px', sm: '32px' }, pt: '14px', pb: { xs: '100px', sm: 5 } }}>
        <Typography sx={{ m: 0, fontSize: '15.5px', lineHeight: 1.6, color: 'text.secondary' }}>
          <Box component="b" sx={{ color: 'text.primary' }}>
            7 СОРОК
          </Box>{' '}
          — сімейне виробництво заморожених напівфабрикатів. Готуємо так, як удома: зі свіжих
          продуктів, без поспіху й без зайвого.
        </Typography>
        <Typography sx={{ mt: '14px', fontSize: '15.5px', lineHeight: 1.6, color: 'text.secondary' }}>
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
                <Typography sx={{ fontSize: '13.5px', color: 'text.disabled', mt: '2px', lineHeight: 1.45 }}>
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
