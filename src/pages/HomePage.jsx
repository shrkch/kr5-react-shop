import { Box, Button, Stack, Typography } from '@mui/material';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { Link } from 'react-router-dom';
import { categories, getProductImage } from '../utils/productUtils.js';
import PageTitle from '../components/PageTitle.jsx';

export default function HomePage() {
  return (
    <Stack spacing={{ xs: 4, md: 5 }}>
      <Box
        component="section"
        sx={{
          display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
          alignItems: 'center', overflow: 'hidden', borderRadius: 4,
          background: 'linear-gradient(125deg, #edf2fb, #dce8f8)', border: '1px solid #dce4ef',
        }}
      >
        <Stack alignItems="flex-start" spacing={2.5} sx={{ p: { xs: 3, sm: 5, md: 6 } }}>
          <PageTitle>Смартфоны iPhone 18</PageTitle>
          <Typography variant="body1" color="text.secondary">
            Сравните модели по характеристикам, цене и наличию. Добавьте подходящий смартфон в корзину и оформите заявку.
          </Typography>
          <Button component={Link} to="/catalog" variant="contained" size="large" endIcon={<ArrowForwardRounded />}>
            Открыть каталог
          </Button>
        </Stack>
        <Box
          component="img"
          src={getProductImage('images/product1-640.jpg')}
          alt="iPhone 18 Pro Max Glacier"
          width="640"
          height="640"
          sx={{ width: 1, height: { xs: 215, sm: 295, md: 370 }, pb: { xs: 2, md: 0 }, objectFit: 'contain', mixBlendMode: 'multiply' }}
        />
      </Box>
      <Stack component="section" spacing={2}>
        <Typography component="h2" variant="h5" fontWeight={730}>Модельный ряд</Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          {Object.entries(categories).map(([id, title]) => (
            <Button component={Link} to={`/catalog?category=${id}`} variant="outlined" key={id} sx={{ justifyContent: 'space-between', bgcolor: '#fff', p: 2, flex: 1 }} endIcon={<ArrowForwardRounded />}>
              {title}
            </Button>
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
}
