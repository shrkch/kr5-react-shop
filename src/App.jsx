import { useEffect, useRef, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import { useStoredState } from './hooks/useStoredState.js';
import { emptyCart, restoreCart } from './utils/cartUtils.js';
import CartPage from './pages/CartPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import ProductPage from './pages/ProductPage.jsx';

export default function App() {
  const [quantities, setQuantities] = useStoredState('shopproject.kr5.cart', emptyCart, restoreCart);
  const [notice, setNotice] = useState(null);
  const mainRef = useRef(null);
  const { pathname } = useLocation();
  const lastPath = useRef(pathname);
  const cartCount = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);

  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  function handleAdd(product) {
    if (!product.isAvailable) return;
    const { id, title } = product;
    setQuantities((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
    setNotice({ title });
  }

  function handleDecrease(id) {
    setQuantities((current) => {
      const updated = { ...current };
      if (updated[id] > 1) updated[id] -= 1;
      else delete updated[id];
      return updated;
    });
  }

  return (
    <div className="app">
      <a className="skip-link" href="#main">К основному содержимому</a>
      <Header cartCount={cartCount} />
      <main className="app-main" id="main" tabIndex={-1} ref={mainRef}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage onAdd={handleAdd} />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/cart" element={<CartPage quantities={quantities} onAdd={handleAdd} onDecrease={handleDecrease} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Snackbar open={Boolean(notice)} autoHideDuration={2400} onClose={(_, reason) => { if (reason !== 'clickaway') setNotice(null); }}>
        <Alert severity="success" variant="filled" onClose={() => setNotice(null)}>
          {notice?.title} добавлен в корзину.
        </Alert>
      </Snackbar>
    </div>
  );
}
