import { useState } from 'react';
import { Typography } from '@mui/material';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/ProductList.jsx';
import RequestStatus from '../components/RequestStatus.jsx';
import { useProductsRequest } from '../hooks/useProductsRequest.js';
import { filterAndSortProducts } from '../utils/productUtils.js';

export default function CatalogPage({ onAdd }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('default');
  const request = useProductsRequest();

  if (request.isLoading || request.error) return <RequestStatus request={request} />;

  const visibleProducts = filterAndSortProducts(request.data, search, category, sort);

  return (
    <>
      <Typography id="products-title" component="h1" variant="h5" gutterBottom>Каталог товаров</Typography>
      <CatalogControls search={search} category={category} sort={sort} onSearch={setSearch} onCategory={setCategory} onSort={setSort} />
      <Typography color="text.secondary" role="status" sx={{ mb: 2 }}>Найдено товаров: {visibleProducts.length}</Typography>
      <ProductList products={visibleProducts} onAdd={onAdd} />
    </>
  );
}
