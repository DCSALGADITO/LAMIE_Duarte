import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Loader from './components/Loader';
import AgeGate from './components/AgeGate';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Cart from './components/Cart';
import { PR } from './utils/products';

import Home from './pages/Home';
import Shop from './pages/Shop';
import NotreDemarche from './pages/NotreDemarche';
import OuNousTrouver from './pages/OuNousTrouver';
import Contact from './pages/Contact';
import DevenirRevendeur from './pages/DevenirRevendeur';
import CheckoutMock from './pages/CheckoutMock';
import ArchiveBoutique from './pages/ArchiveBoutique';

const CART_KEY = 'lamie_cart';

type CartState = Record<string, number>;

function ScrollToTop(): null {
  const { pathname } = useLocation();
  useEffect(() => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.documentElement.scrollTo({ top: 0, behavior: 'instant' });
      document.body.scrollTo({ top: 0, behavior: 'instant' });
    }, 10);
  }, [pathname]);
  return null;
}

function App(): JSX.Element {
  const [cart, setCart] = useState<CartState>({});
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) {
        const parsed: CartState = JSON.parse(raw);
        const newCart: CartState = {};
        Object.keys(parsed).forEach(id => {
          if (PR[id] && typeof parsed[id] === 'number' && parsed[id] > 0) {
            newCart[id] = parsed[id];
          }
        });
        setCart(newCart);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll('.rv,.stg').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 60) {
          el.classList.add('in');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    setTimeout(() => {
      document.querySelectorAll('.rv,.stg').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('in');
        }
      });
    }, 100);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (id: string): void => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setIsCartOpen(true);
  };

  const updQty = (id: string, delta: number): void => {
    setCart(prev => {
      const newCart = { ...prev };
      const nextQty = Math.max(0, (newCart[id] || 0) + delta);
      if (nextQty === 0) {
        delete newCart[id];
      } else {
        newCart[id] = nextQty;
      }
      return newCart;
    });
  };

  const cartItemsCount = Object.values(cart).reduce((sum, q) => sum + q, 0);

  return (
    <>
      <ScrollToTop />
      <Loader />
      <AgeGate />

      <div id="overlay" className={isCartOpen ? 'on' : ''} onClick={() => setIsCartOpen(false)}></div>

      <Navbar cartItemsCount={cartItemsCount} openCart={() => setIsCartOpen(true)} />

      <main>
        <Routes>
          <Route path="/" element={<Home cart={cart} addToCart={addToCart} />} />
          <Route path="/boutique" element={<Shop addToCart={addToCart} cart={cart} />} />
          <Route path="/notre-demarche" element={<NotreDemarche />} />
          <Route path="/ou-nous-trouver" element={<OuNousTrouver />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/devenir-revendeur" element={<DevenirRevendeur />} />
          <Route path="/checkout" element={<CheckoutMock cart={cart} />} />
          <Route path="/archive-boutique" element={<ArchiveBoutique addToCart={addToCart} />} />
        </Routes>
      </main>

      <Footer />

      <Cart
        isOpen={isCartOpen}
        closeCart={() => setIsCartOpen(false)}
        cart={cart}
        updQty={updQty}
      />
    </>
  );
}

export default App;
