import { Alert, Box, Button, CircularProgress, Typography } from '@mui/material';

export default function RequestStatus({
  request,
  loadingMessage = 'Загрузка товаров...',
  errorMessage = 'Не удалось загрузить каталог.',
}) {
  if (request.isLoading) {
    return (
      <Box role="status" sx={{ display: 'grid', placeItems: 'center', alignContent: 'center', minHeight: 240 }}>
        <CircularProgress aria-hidden="true" />
        <Typography sx={{ mt: 2 }}>{loadingMessage}</Typography>
      </Box>
    );
  }

  if (request.error) {
    return (
      <Box sx={{ display: 'grid', gap: 2 }}>
        <Alert severity="error">{errorMessage}</Alert>
        <Button type="button" variant="contained" onClick={request.retry}>Попробовать снова</Button>
      </Box>
    );
  }

  return null;
}
