import { Alert, Button, CircularProgress, Stack, Typography } from '@mui/material';

export default function RequestStatus({ request, errorMessage = 'Не удалось загрузить каталог.' }) {
  if (request.isLoading) {
    return (
      <Stack direction="row" spacing={1.5} alignItems="center" role="status" sx={{ py: 3 }}>
        <CircularProgress size={22} aria-hidden="true" />
        <Typography>Загрузка…</Typography>
      </Stack>
    );
  }

  if (request.error) {
    return (
      <Alert severity="error" action={<Button color="inherit" onClick={request.retry}>Повторить</Button>}>
        {errorMessage}
      </Alert>
    );
  }

  return null;
}
