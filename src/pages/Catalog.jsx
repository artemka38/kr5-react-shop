import { useState } from 'react';
import { Stack, Typography } from '@mui/material';
import CatalogControls from '../components/CatalogControls.jsx';
import ProductList from '../components/Products.jsx';
import RequestState from '../components/RequestState.jsx';
import { prepareCatalog } from '../catalog.js';
import { useProducts } from '../hooks/useProducts.js';

export default function Catalog({ onAdd }) {
  const [filters, setFilters] = useState({ query: '', category: 'all', sort: 'default', availableOnly: false });
  const request = useProducts();
  if (request.loading || request.error) return <RequestState request={request} />;
  const { query, category, sort, availableOnly } = filters;
  const items = prepareCatalog(request.data, query, category, availableOnly, sort);

  function changeFilter(name, value) {
    setFilters((previous) => ({ ...previous, [name]: value }));
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5" component="h1">Каталог товаров</Typography>
      <CatalogControls filters={filters} onChange={changeFilter} />
      <Typography role="status">Найдено товаров: {items.length}</Typography>
      <ProductList products={items} onAdd={onAdd} />
    </Stack>
  );
}
