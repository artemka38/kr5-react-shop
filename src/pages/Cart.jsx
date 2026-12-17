import { Alert, Button, IconButton, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { rubles } from '../catalog.js';

export default function Cart({ items, onChange, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography component="h1" variant="h4">Корзина</Typography>
      {items.length === 0 ? (
        <>
          <Alert severity="info">В корзине пока нет товаров.</Alert>
          <Button component={Link} to="/catalog" variant="contained">Перейти в каталог</Button>
        </>
      ) : (
        <>
          <Stack component="ul" spacing={2} sx={{ listStyle: 'none', width: '100%', p: 0, m: 0 }}>
            {items.map(({ id, title, quantity, unitPrice }) => (
              <Paper component="li" key={id} sx={{ p: 2 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
                  <Stack spacing={0.5} sx={{ flex: 1 }}>
                    <Typography component={Link} to={`/catalog/${id}`}>{title}</Typography>
                    <Typography color="text.secondary">{rubles(unitPrice)} за шт.</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <IconButton aria-label={`Уменьшить количество: ${title}`} disabled={quantity <= 1} onClick={() => onChange(id, -1)}>−</IconButton>
                    <Typography aria-live="polite">{quantity}</Typography>
                    <IconButton aria-label={`Увеличить количество: ${title}`} onClick={() => onChange(id, 1)}>+</IconButton>
                  </Stack>
                  <Typography>{rubles(unitPrice * quantity)}</Typography>
                  <Button color="error" onClick={() => onRemove(id)} aria-label={`Удалить: ${title}`}>Удалить</Button>
                </Stack>
              </Paper>
            ))}
          </Stack>
          <Typography variant="h6" component="p" aria-live="polite">Итого: {rubles(total)}</Typography>
          <Button component={Link} to="/order" variant="contained">Оставить заявку</Button>
        </>
      )}
    </Stack>
  );
}
