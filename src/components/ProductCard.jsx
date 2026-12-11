import { Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { categories, formatPrice, getProductImage, getSalePrice } from '../utils/productUtils.js';

export function ProductPrice({ product, variant = 'h6', sx }) {
  return (
    <Typography variant={variant} component="p" sx={sx}>
      {formatPrice(getSalePrice(product))}
      {product.discountPercent > 0 && (
        <Typography component="del" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
          {formatPrice(product.price)}
        </Typography>
      )}
    </Typography>
  );
}

export function ProductChips({ product, size, sx }) {
  return (
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={sx}>
      <Chip label={categories[product.category] ?? product.category} size={size} variant="outlined" />
      <Chip
        size={size}
        label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        color={product.isAvailable ? 'success' : 'default'}
      />
      <Chip label={`Рейтинг ${product.rating}`} size={size} color="secondary" variant="outlined" />
    </Stack>
  );
}

export default function ProductCard({ product, onAdd }) {
  return (
    <Card component="article" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          image={getProductImage(product.image)}
          alt={product.title}
          loading="lazy"
          sx={{ height: 180, objectFit: 'contain', objectPosition: 'center' }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>{product.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>
        <ProductPrice product={product} sx={{ mb: 1 }} />
        <ProductChips product={product} size="small" />
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="small"
            variant="outlined"
            aria-label={`Подробнее о ${product.title}`}
          >
            Подробнее
          </Button>
          <Button size="small" variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)}>
            {product.isAvailable ? 'Добавить' : 'Недоступно'}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}
