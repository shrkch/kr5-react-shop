import { Typography } from '@mui/material';

export default function PageTitle({ children }) {
  return (
    <Typography component="h1" variant="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.25rem' } }}>
      {children}
    </Typography>
  );
}
