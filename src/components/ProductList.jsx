import { Alert, Box } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) {
    return <Alert severity="info">По выбранным условиям товары не найдены.</Alert>;
  }

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
    </Box>
  );
}
