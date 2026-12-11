import { Button, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Paper component="section" elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
      <Typography variant="h4" component="h1">Страница не найдена</Typography>
      <Typography color="text.secondary">
        Возможно, адрес был введён неправильно или такой страницы больше не существует.
      </Typography>
      <Button component={Link} to="/" variant="contained">Вернуться на главную</Button>
    </Paper>
  );
}
