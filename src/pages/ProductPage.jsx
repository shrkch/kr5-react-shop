import { Alert, Box, Button, Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import { Link, useParams } from 'react-router-dom';
import PageTitle from '../components/PageTitle.jsx';
import { ProductAvailability, ProductPrice } from '../components/ProductCard.jsx';
import RequestStatus from '../components/RequestStatus.jsx';
import { useProductsRequest } from '../hooks/useProductsRequest.js';
import { categories, getProductImage } from '../utils/productUtils.js';

export default function ProductPage({ onAdd }) {
  const { productId } = useParams();
  const request = useProductsRequest(productId);
  const product = request.data;

  return (
    <Stack spacing={2.5} alignItems="flex-start">
      <Button component={Link} to="/catalog" startIcon={<ArrowBackRounded />}>К каталогу</Button>
      <RequestStatus request={request} errorMessage="Не удалось загрузить данные товара." />
      {!request.isLoading && !request.error && !product && (
        <>
          <PageTitle>Товар не найден</PageTitle>
          <Alert severity="warning">Проверьте адрес или выберите товар в каталоге.</Alert>
        </>
      )}
      {product && (
        <Card sx={{ width: 1, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.95fr 1.05fr' } }}>
          <Box sx={{ bgcolor: '#f0f4fa', display: 'grid', placeItems: 'center', p: 3 }}>
            <CardMedia
              component="img"
              image={getProductImage(product.image)}
              alt={product.title}
              width="640"
              height="640"
              sx={{ width: 1, maxWidth: 430, height: { xs: 230, md: 360 }, objectFit: 'contain', mixBlendMode: 'multiply' }}
            />
          </Box>
          <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
            <Stack spacing={2} alignItems="flex-start">
              <Typography color="text.secondary">{categories[product.category] ?? product.category}</Typography>
              <PageTitle>{product.title}</PageTitle>
              <ProductAvailability available={product.isAvailable} />
              <Typography color="text.secondary">{product.description}</Typography>
              <Typography variant="body2">Рейтинг {product.rating.toLocaleString('ru-RU')} из 5</Typography>
              <ProductPrice product={product} />
              <Button variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)}>
                В корзину
              </Button>
            </Stack>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}
