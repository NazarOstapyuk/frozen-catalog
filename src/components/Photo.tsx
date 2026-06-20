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
