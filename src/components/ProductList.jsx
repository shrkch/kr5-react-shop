import { Alert, Box } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <Alert severity="info">По выбранным условиям товары не найдены.</Alert>;
  }

  return (
    <Box
      component="section"
      aria-labelledby="products-title"
      sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 3 }}
    >
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
    </Box>
  );
}
