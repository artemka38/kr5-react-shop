import { Alert, Box, Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { categories, priceWithDiscount, productImage, rubles } from '../catalog.js';

export function ProductDetails({ product, size }) {
  return (
    <Stack spacing={1}>
      <Typography variant="h6" component="p">
        {rubles(priceWithDiscount(product))}
        {product.discountPercent > 0 && (
          <Typography component="del" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
            {rubles(product.price)}
          </Typography>
        )}
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
        <Chip size={size} label={categories[product.category] ?? product.category} variant="outlined" />
        <Chip size={size} label={product.isAvailable ? 'В наличии' : 'Нет в наличии'} color={product.isAvailable ? 'success' : 'default'} />
        <Chip size={size} label={`Рейтинг ${product.rating}`} color="secondary" variant="outlined" />
      </Stack>
    </Stack>
  );
}

export function ProductPhoto({ product, detail = false }) {
  if (!product.image) return null;
  return (
    <CardMedia
      component="img"
      image={productImage(product.image)}
      alt={product.title}
      loading={detail ? 'eager' : 'lazy'}
      sx={{ height: detail ? { xs: 240, md: 360 } : 180, objectFit: 'contain', objectPosition: 'center' }}
    />
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <Card component="article" sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <ProductPhoto product={product} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>{product.title}</Typography>
        {product.description && <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{product.description}</Typography>}
        <ProductDetails product={product} size="small" />
      </CardContent>
      <CardActions sx={{ flexWrap: 'wrap', gap: 1, px: 2, pb: 2 }} disableSpacing>
        <Button size="small" variant="outlined" component={Link} to={`/catalog/${product.id}`} aria-label={`Подробнее о товаре «${product.title}»`}>
          Подробнее
        </Button>
        <Button size="small" variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)}>
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </Button>
      </CardActions>
    </Card>
  );
}

export default function ProductList({ products, onAdd }) {
  if (!products.length) return <Alert severity="info">По выбранным условиям товары не найдены.</Alert>;
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 3 }}>
      {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
    </Box>
  );
}
