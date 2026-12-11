import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import { NavLink, useMatch } from 'react-router-dom';

const menu = [
  { to: '/', text: 'Главная' },
  { to: '/catalog', text: 'Каталог' },
  { to: '/order', text: 'Заявка' },
];

function NavButton({ to, ...props }) {
  const end = to === '/';
  const match = useMatch({ path: to, end });
  return (
    <Button component={NavLink} to={to} end={end} color="inherit" variant={match ? 'contained' : 'text'} {...props} />
  );
}

export default function Header({ cartCount }) {
  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div">React Shop</Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>Учебный интернет-магазин на React</Typography>
        </Box>

        <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {menu.map(({ to, text }) => (
            <NavButton key={to} to={to}>
              {text}
            </NavButton>
          ))}
          <NavButton
            to="/cart"
            aria-label={`Корзина, товаров: ${cartCount}`}
            startIcon={<Badge badgeContent={cartCount} color="secondary"><ShoppingCartIcon /></Badge>}
          >
            Корзина
          </NavButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
