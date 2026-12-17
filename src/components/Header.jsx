import ShoppingCart from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import { NavLink, useMatch } from 'react-router-dom';

function MenuLink({ to, children, ...props }) {
  const end = to === '/';
  const active = useMatch({ path: to, end });
  return (
    <Button component={NavLink} to={to} end={end} color="inherit" variant={active ? 'contained' : 'text'} {...props}>
      {children}
    </Button>
  );
}

export default function Header({ count }) {
  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div">React Shop</Typography>
          <Typography variant="body2">Учебный магазин Tommy Hilfiger</Typography>
        </Box>
        <Box component="nav" aria-label="Основное меню" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <MenuLink to="/">Главная</MenuLink>
          <MenuLink to="/catalog">Каталог</MenuLink>
          <MenuLink to="/order">Заявка</MenuLink>
          <MenuLink to="/contacts">Контакты</MenuLink>
          <MenuLink to="/cart" aria-label={`Корзина, товаров: ${count}`} startIcon={
            <Badge badgeContent={count} color="secondary"><ShoppingCart /></Badge>
          }>Корзина</MenuLink>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
