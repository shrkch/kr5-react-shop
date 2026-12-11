import { Alert, Box, Button, Card, IconButton, Paper, Stack, Typography } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import RemoveRounded from '@mui/icons-material/RemoveRounded';
import { Link } from 'react-router-dom';
import RequestStatus from '../components/RequestStatus.jsx';
import { useProductsRequest } from '../hooks/useProductsRequest.js';
import { formatPrice, getProductImage, getSalePrice } from '../utils/productUtils.js';

function CartItems({ quantities, onAdd, onDecrease }) {
  const request = useProductsRequest();

  if (request.isLoading || request.error) return <RequestStatus request={request} />;

  const productsById = new Map(request.data.map((product) => [String(product.id), product]));
  const products = Object.entries(quantities).map(([id, quantity]) => ({ id, quantity, product: productsById.get(id) }));
  const total = products.reduce((sum, { product, quantity }) =>
    product?.isAvailable ? sum + quantity * getSalePrice(product) : sum, 0,
  );

  return (
    <>
      {products.map(({ id, quantity, product }) => (
        <Card key={id} sx={{ p: 2 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'flex-start', sm: 'center' }}>
            {product && <Box component="img" src={getProductImage(product.image)} alt="" sx={{ width: 76, height: 76, objectFit: 'contain' }} />}
            <Box sx={{ flex: 1 }}>
              {product ? (
                <Typography component={Link} to={`/catalog/${id}`} color="primary" fontWeight={700}>{product.title}</Typography>
              ) : (
                <Typography fontWeight={700}>Товар №{id}</Typography>
              )}
              <Typography color="text.secondary">
                {product?.isAvailable ? formatPrice(getSalePrice(product)) : 'Сейчас недоступен'}
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <IconButton onClick={() => onDecrease(id)} aria-label={`Уменьшить количество: ${product?.title ?? id}`}>
                <RemoveRounded />
              </IconButton>
              <Typography aria-label="Количество">{quantity}</Typography>
              <IconButton onClick={() => onAdd(product)} disabled={!product?.isAvailable} aria-label={`Увеличить количество: ${product?.title ?? id}`}>
                <AddRounded />
              </IconButton>
            </Stack>
          </Stack>
        </Card>
      ))}
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={1}>
        <Typography component="p" variant="h6">Итого: {formatPrice(total)}</Typography>
        <Button component={Link} to="/order" variant="contained">Оформить заявку</Button>
      </Stack>
    </>
  );
}

export default function CartPage({ quantities, onAdd, onDecrease }) {
  const hasItems = Object.keys(quantities).length > 0;
  return (
    <Paper component="section" elevation={2} sx={{ p: 4, display: 'grid', gap: 2 }}>
      <Typography variant="h4" component="h1">Корзина</Typography>
      {hasItems ? (
        <CartItems quantities={quantities} onAdd={onAdd} onDecrease={onDecrease} />
      ) : (
        <>
          <Alert severity="info">Корзина пока пуста.</Alert>
          <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>
        </>
      )}
    </Paper>
  );
}
