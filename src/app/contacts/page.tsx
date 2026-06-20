import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import BrandMark from '@/components/BrandMark';
import { SHADOWS } from '@/theme/shadows';

const ROWS: [string, string][] = [
  ['Телефон', '+38 (067) 000-00-00'],
  ['Email', 'hello@7sorok.ua'],
  ['Адреса', 'м. Івано-Франківськ, вул. Шевченка, 12'],
  ['Графік', 'Пн–Нд · 09:00–21:00'],
  ['Instagram', '@7sorok.food'],
];

export default function ContactsPage() {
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
          Контакти
        </Typography>
      </Box>
      <Box sx={{ px: { xs: '22px', sm: '32px' }, pt: 2, pb: { xs: '100px', sm: 5 } }}>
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
              <Typography component="span" sx={{ fontSize: '13px', color: 'text.disabled', flexShrink: 0 }}>
                {k}
              </Typography>
              <Typography component="span" sx={{ fontSize: '14.5px', fontWeight: 600, color: 'text.primary', textAlign: 'right' }}>
                {v}
              </Typography>
            </Box>
          ))}
        </Paper>
      </Box>
    </Box>
  );
}
