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
