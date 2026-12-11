import { Alert, Button, Card, CardContent, CardMedia, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { ProductChips, ProductPrice } from '../components/ProductCard.jsx';
import RequestStatus from '../components/RequestStatus.jsx';
import { useProductsRequest } from '../hooks/useProductsRequest.js';
import { getProductImage } from '../utils/productUtils.js';

export default function ProductPage() {
  const { productId } = useParams();
  const request = useProductsRequest(productId);
  const product = request.data;

  if (request.isLoading || request.error) {
    return <RequestStatus request={request} loadingMessage="Загрузка товара..." errorMessage="Не удалось загрузить товар." />;
  }

  return (
    <Stack spacing={2}>
      <Button component={Link} to="/catalog" variant="text">← Назад в каталог</Button>
      {product ? (
        <Card sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '360px 1fr' } }}>
          {product.image && (
            <CardMedia
              component="img"
              image={getProductImage(product.image)}
              alt={product.title}
              sx={{ height: { xs: 240, md: 360 }, objectFit: 'contain', objectPosition: 'center' }}
            />
          )}
          <CardContent>
            <Typography variant="h4" component="h1" gutterBottom>{product.title}</Typography>
            <Typography color="text.secondary" sx={{ mb: 2 }}>{product.description}</Typography>
            <ProductChips product={product} sx={{ mb: 2 }} />
            <ProductPrice product={product} variant="h5" sx={{ mb: 2 }} />
            <Button component={Link} to="/order" variant="contained">Оставить заявку</Button>
          </CardContent>
        </Card>
      ) : (
        <Alert severity="warning">Товар не найден.</Alert>
      )}
    </Stack>
  );
}
