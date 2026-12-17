import { Container } from '@mui/material';
import { Route, Routes } from 'react-router-dom';
import { priceWithDiscount } from './catalog.js';
import { emptyCart, restoreCart } from './cart.js';
import Header from './components/Header.jsx';
import { useSavedState } from './hooks/useSavedState.js';
import Catalog from './pages/Catalog.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Order from './pages/Order.jsx';
import { Contacts, Home, NotFound } from './pages/StorePages.jsx';

export default function App() {
  const [cart, setCart] = useSavedState('react-shop-artem.cart', emptyCart, restoreCart);
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  function addProduct(product) {
    if (!product.isAvailable) return;
    const { id, title } = product;
    const unitPrice = priceWithDiscount(product);

    setCart((items) => {
      if (items.some((item) => item.id === id)) {
        return items.map((item) => item.id === id
          ? { ...item, title, unitPrice, quantity: item.quantity + 1 }
          : item);
      }
      return [...items, { id, title, unitPrice, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart((items) => items.map((item) => item.id === id
      ? { ...item, quantity: Math.max(1, item.quantity + amount) }
      : item));
  }

  function removeProduct(id) {
    setCart((items) => items.filter((item) => item.id !== id));
  }

  return (
    <>
      <Header count={count} />
      <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog onAdd={addProduct} />} />
          <Route path="/catalog/:productId" element={<Product />} />
          <Route path="/cart" element={<Cart items={cart} onChange={changeQuantity} onRemove={removeProduct} />} />
          <Route path="/order" element={<Order />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>
    </>
  );
}
