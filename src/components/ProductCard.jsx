import { Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { categories, formatPrice, getProductImage, getSalePrice } from '../utils/productUtils.js';

export function ProductPrice({ product }) {
  return (
    <Stack direction="row" spacing={1} alignItems="baseline" flexWrap="wrap">
      <Typography variant="h6" component="span" fontWeight={760}>
        {formatPrice(getSalePrice(product))}
      </Typography>
      {product.discountPercent > 0 && (
        <Typography component="del" variant="body2" color="text.secondary">
          {formatPrice(product.price)}
        </Typography>
      )}
    </Stack>
  );
}

export function ProductAvailability({ available }) {
  return <Chip size="small" label={available ? 'В наличии' : 'Нет в наличии'} color={available ? 'success' : 'default'} variant="outlined" />;
}

export default function ProductCard({ product, onAdd }) {
  const productPath = `/catalog/${product.id}`;

  return (
    <Card component="article" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ position: 'relative', bgcolor: '#f8fafd', p: 2 }}>
        <CardMedia
          component="img"
          image={getProductImage(product.image)}
          alt={product.title}
          width="640"
          height="640"
          loading="lazy"
          sx={{ width: 1, height: { xs: 175, sm: 198 }, objectFit: 'contain', mixBlendMode: 'multiply' }}
        />
        {product.discountPercent > 0 && (
          <Chip label={`−${product.discountPercent}%`} size="small" sx={{ position: 'absolute', top: 12, right: 12, bgcolor: '#eaf0fc', color: 'primary.dark' }} />
        )}
      </Box>
      <CardContent sx={{ flexGrow: 1 }}>
        <Stack spacing={0.75} alignItems="flex-start">
          <Typography variant="body2" color="text.secondary">{categories[product.category] ?? product.category}</Typography>
          <Typography variant="h6" component="h2" fontWeight={700}>{product.title}</Typography>
          <ProductPrice product={product} />
          <ProductAvailability available={product.isAvailable} />
        </Stack>
      </CardContent>
      <CardActions sx={{ flexWrap: 'wrap', gap: 1, px: 2, pb: 2 }} disableSpacing>
        <Button component={Link} to={productPath} variant="outlined" aria-label={`Подробнее о ${product.title}`}>
          Подробнее
        </Button>
        <Button variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)} aria-label={`В корзину: ${product.title}`}>
          В корзину
        </Button>
      </CardActions>
    </Card>
  );
}
