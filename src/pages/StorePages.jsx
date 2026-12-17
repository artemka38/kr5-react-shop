import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <Paper sx={{ p: { xs: 3, md: 6 } }}>
      <Stack spacing={2} alignItems="flex-start">
        <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
          Одежда и аксессуары Tommy Hilfiger
        </Typography>
        <Typography color="text.secondary">
          Выберите поло, рубашку или рюкзак в каталоге учебного магазина.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <Button component={Link} to="/catalog" variant="contained">Перейти в каталог</Button>
          <Button component={Link} to="/order" variant="outlined">Оставить заявку</Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

export function Contacts() {
  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h4" component="h1">Контакты</Typography>
      <Typography>Телефон: +7 (900) 000-00-00</Typography>
      <Typography>E-mail: info@example.com</Typography>
      <Typography>Адрес: г. Москва, учебный проект</Typography>
      <Button component={Link} to="/order" variant="contained">Открыть форму</Button>
    </Stack>
  );
}

export function NotFound() {
  return (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h4" component="h1">404. Страница не найдена</Typography>
      <Button component={Link} to="/" variant="contained">На главную</Button>
    </Stack>
  );
}
