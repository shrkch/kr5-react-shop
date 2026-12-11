import { AppBar, Badge, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import { Link, NavLink } from 'react-router-dom';

const menu = [
  { to: '/', text: 'Главная' },
  { to: '/catalog', text: 'Каталог' },
  { to: '/order', text: 'Заявка' },
];

const navStyle = {
  color: 'text.secondary',
  px: { xs: 1, sm: 1.5 },
  '&.active': { color: 'primary.dark', bgcolor: '#eaf0fc' },
};

export default function Header({ cartCount }) {
  return (
    <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: { xs: 0.5, sm: 3 }, py: 1.25, flexWrap: 'wrap' }}>
          <Typography
            component={Link}
            to="/"
            sx={{ color: 'text.primary', textDecoration: 'none', fontWeight: 820, letterSpacing: '-0.04em', fontSize: 24 }}
          >
            ShopProject
          </Typography>
          <Box
            component="nav"
            aria-label="Основная навигация"
            sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, ml: { sm: 'auto' }, width: { xs: 1, sm: 'auto' } }}
          >
            {menu.map(({ to, text }) => (
              <Button key={to} component={NavLink} to={to} end={to === '/'} sx={navStyle}>
                {text}
              </Button>
            ))}
            <Button component={NavLink} to="/cart" sx={{ ...navStyle, gap: 1 }} aria-label={`Корзина, товаров: ${cartCount}`}>
              <Badge badgeContent={cartCount} color="primary" showZero>
                <ShoppingBagOutlined fontSize="small" />
              </Badge>
              Корзина
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
