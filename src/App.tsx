import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ComicCartProvider } from './context/ComicCartContext';
import { Analytics } from '@vercel/analytics/react';
import PageMeta from './components/PageMeta';

// Pages
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import Restaurant from './pages/demos/Restaurant';
import RestaurantMenu from './pages/demos/RestaurantMenu';
import Photographer from './pages/demos/Photographer';
import ComicStore from './pages/demos/ComicStore';
import ComicProduct from './pages/demos/ComicProduct';
import ComicCart from './pages/demos/ComicCart';
import ComicSearch from './pages/demos/ComicSearch';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  // Scroll to top on route change
  if (typeof window !== 'undefined') {
    window.scrollTo(0, 0);
  }
  
  return null;
}

import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <LanguageProvider>
        <PageMeta />
        <ComicCartProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/demo/restaurant" element={<Restaurant />} />
            <Route path="/demo/restaurant/menu" element={<RestaurantMenu />} />
            <Route path="/demo/photographer" element={<Photographer />} />
            <Route path="/demo/comic-store" element={<ComicStore />} />
            <Route path="/demo/comic-store/product/:id" element={<ComicProduct />} />
            <Route path="/demo/comic-store/cart" element={<ComicCart />} />
            <Route path="/demo/comic-store/search" element={<ComicSearch />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Analytics />
        </ComicCartProvider>
      </LanguageProvider>
    </Router>
  );
}
