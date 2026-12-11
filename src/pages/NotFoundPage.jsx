import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';

export default function NotFoundPage() {
  return (
    <Stack spacing={2.5} alignItems="flex-start">
      <PageTitle>404 · Страница не найдена</PageTitle>
      <Typography color="text.secondary">Проверьте адрес или вернитесь на главную.</Typography>
      <Button component={Link} to="/" variant="contained">На главную</Button>
    </Stack>
  );
}
