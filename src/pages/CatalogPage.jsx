import { useState } from 'react';
import { Stack, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls.jsx';
import PageTitle from '../components/PageTitle.jsx';
import ProductList from '../components/ProductList.jsx';
import RequestStatus from '../components/RequestStatus.jsx';
import { useProductsRequest } from '../hooks/useProductsRequest.js';
import { categories, filterAndSortProducts } from '../utils/productUtils.js';

export default function CatalogPage({ onAdd }) {
  const [params, setParams] = useSearchParams();
  const urlCategory = params.get('category');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(() => Object.hasOwn(categories, urlCategory) ? urlCategory : 'all');
  const [sort, setSort] = useState('default');
  const request = useProductsRequest();
  const visibleProducts = filterAndSortProducts(request.data ?? [], search, category, sort);

  function changeCategory(value) {
    setCategory(value);
    if (urlCategory !== null) setParams({}, { replace: true });
  }

  function reset() {
    setSearch('');
    changeCategory('all');
    setSort('default');
  }

  return (
    <Stack spacing={2.5}>
      <PageTitle>Каталог смартфонов</PageTitle>
      <CatalogControls search={search} category={category} sort={sort} onSearch={setSearch} onCategory={changeCategory} onSort={setSort} onReset={reset} />
      <RequestStatus request={request} />
      {!request.isLoading && !request.error && (
        <>
          <Typography color="text.secondary" role="status">Найдено товаров: {visibleProducts.length}</Typography>
          <ProductList products={visibleProducts} onAdd={onAdd} />
        </>
      )}
    </Stack>
  );
}
