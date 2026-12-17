import { Alert, Button, Card, CardContent, Stack, Typography } from '@mui/material';
import { Link, useParams } from 'react-router-dom';
import { ProductDetails, ProductPhoto } from '../components/Products.jsx';
import RequestState from '../components/RequestState.jsx';
import { useProducts } from '../hooks/useProducts.js';

export default function Product() {
  const { productId } = useParams();
  const request = useProducts(productId);
  if (request.loading || request.error) {
    return <RequestState request={request} subject="товар" loadingText="Загрузка товара…" />;
  }
  const product = request.data;

  return (
    <Stack spacing={2}>
      <Button component={Link} to="/catalog">← Назад в каталог</Button>
      {product ? (
        <Card sx={{ display: 'grid', gridTemplateColumns: { md: '360px 1fr' } }}>
          <ProductPhoto product={product} detail />
          <CardContent>
            <Stack spacing={2} alignItems="flex-start">
              <Typography component="h1" variant="h4">{product.title}</Typography>
              {product.description && <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{product.description}</Typography>}
              <ProductDetails product={product} />
              <Button variant="contained" component={Link} to={`/order?product=${product.id}`}>
                Оставить заявку
              </Button>
            </Stack>
          </CardContent>
        </Card>
      ) : <Alert severity="warning">Товар не найден.</Alert>}
    </Stack>
  );
}
