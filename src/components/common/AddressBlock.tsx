import { Box, Typography, Link as MuiLink } from '@mui/material';

export default function AddressBlock() {
  return (
    <Box component="address" sx={{ borderRadius: 1, height: '100%', fontStyle: 'normal' }}>
      <Typography component="p">M.Sc. Psych., HP Psych. Paulina Tolk</Typography>
      <Typography component="p">Systemische Therapeutin und Beraterin (SG)</Typography>
      <Typography component="p">Praxis für Psychotherapie</Typography>
      <Typography component="p">Beckergrube 2</Typography>
      <Typography component="p">23552 Lübeck</Typography>
      <Box component="div" sx={{ mt: 1 }}>
        <Typography component="p">
          Mobil:{' '}
          <MuiLink
            href="tel:+4915755504410"
            underline="none"
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            0157 55504410
          </MuiLink>
        </Typography>
        <Typography component="p">
          E-Mail:{' '}
          <MuiLink
            href="mailto:therapie.tolk@gmail.com"
            underline="none"
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            therapie.tolk@gmail.com
          </MuiLink>
        </Typography>
      </Box>
    </Box>
  );
}
