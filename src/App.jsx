import { useCallback, useEffect, useRef, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryGrid } from './components/CategoryGrid';
import { TrendingProducts } from './components/TrendingProducts';
import { ShowcaseTabs } from './components/ShowcaseTabs';
import { DealsBanner } from './components/DealsBanner';
import { FeaturedCollection } from './components/FeaturedCollection';
import { ValueProps } from './components/ValueProps';
import { Testimonials } from './components/Testimonials';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { MiniCartDrawer } from './components/MiniCartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { Toast } from './components/Toast';
import {
  CATEGORIES,
  INITIAL_CART_ITEMS,
  INITIAL_WISHLIST_IDS,
  TRENDING_PRODUCTS,
} from './data/catalog';

export default function App() {
  const [cartItems, setCartItems] = useState(INITIAL_CART_ITEMS);
  const [wishlistIds, setWishlistIds] = useState(INITIAL_WISHLIST_IDS);
  const [activeTab, setActiveTab] = useState('bestsellers');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = useCallback(
    (product) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            variant: product.variant || 'Standard',
            price: product.price,
            quantity: 1,
            image: product.image,
          },
        ];
      });
      showToast(`${product.name} added to bag`);
    },
    [showToast]
  );

  const handleAddLaunchBundle = useCallback(() => {
    const audio = TRENDING_PRODUCTS.find((p) => p.id === 'nova-pulse-anc');
    const watch = TRENDING_PRODUCTS.find((p) => p.id === 'chrono-titan-s2');
    if (audio) handleAddToCart(audio);
    if (watch) handleAddToCart(watch);
    showToast('Curated Launch Bundle added to bag');
    setIsCartOpen(true);
  }, [handleAddToCart, showToast]);

  const handleUpdateQuantity = useCallback((productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback(
    (productId) => {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
      showToast('Removed item from bag');
    },
    [showToast]
  );

  const handleCheckout = useCallback(() => {
    setIsCartOpen(false);
    showToast('Proceeding to NOVA MARKET Checkout...');
  }, [showToast]);

  const handleToggleWishlist = useCallback(
    (product) => {
      setWishlistIds((prev) =>
        prev.includes(product.id)
          ? prev.filter((id) => id !== product.id)
          : [...prev, product.id]
      );
      showToast('Updated your Wishlist');
    },
    [showToast]
  );

  const handleSelectCategory = useCallback(
    (categoryId) => {
      setSelectedCategory(categoryId);
      if (!categoryId) {
        showToast('Showing all categories');
        return;
      }
      const match = CATEGORIES.find((c) => c.id === categoryId);
      if (match) {
        showToast(`Selected ${match.name} (${match.itemsCount} items)`);
      }
    },
    [showToast]
  );

  const handleSubscribe = useCallback(() => {
    showToast('Subscribed! Welcome to NOVA MARKET.');
  }, [showToast]);

  const handleSearchSubmit = useCallback(
    (query, count) => {
      if (!query) return;
      showToast(
        count > 0
          ? `Found ${count} matching product${count === 1 ? '' : 's'} for "${query}"`
          : `No products found for "${query}"`
      );
    },
    [showToast]
  );

  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col">
      <AnnouncementBar />
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateTab={setActiveTab}
      />

      <main className="flex-1">
        <HeroSection onAddBundle={handleAddLaunchBundle} />
        <CategoryGrid
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />
        <TrendingProducts
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />
        <ShowcaseTabs
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          onAddToCart={handleAddToCart}
        />
        <DealsBanner />
        <FeaturedCollection />
        <ValueProps />
        <Testimonials />
        <NewsletterSection onSubscribe={handleSubscribe} />
      </main>

      <Footer />

      <MiniCartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onAddToCart={handleAddToCart}
        onSearchSubmit={handleSearchSubmit}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
