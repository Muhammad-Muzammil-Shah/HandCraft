import React, { useState, useEffect } from 'react';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Toast } from './components/common/Toast';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SellerShopPage } from './pages/SellerShopPage';
import { BecomeSellerPage } from './pages/BecomeSellerPage';
import { CustomJewelryPage } from './pages/CustomJewelryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { CustomerAccountPage } from './pages/CustomerAccountPage';
import { SellerDashboardPage } from './pages/SellerDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { InfoPage } from './pages/InfoPage';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParam, setViewParam] = useState<string | undefined>(undefined);

  const { activeRole, setActiveRole } = useMarketplace();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, viewParam]);

  const handleNavigate = (view: string, param?: string) => {
    setCurrentView(view);
    setViewParam(param);
  };

  // Hidden demo shortcut (Ctrl+Shift+R) to cycle Customer -> Seller -> Admin views.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'r')) return;
      e.preventDefault();
      if (activeRole === 'customer') {
        setActiveRole('seller');
        handleNavigate('seller-dashboard');
      } else if (activeRole === 'seller') {
        setActiveRole('admin');
        handleNavigate('admin-dashboard');
      } else {
        setActiveRole('customer');
        handleNavigate('home');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRole]);

  const renderPage = () => {
    // Role override for quick view switching
    if (activeRole === 'seller' && currentView === 'home') {
      return <SellerDashboardPage onNavigate={handleNavigate} />;
    }
    if (activeRole === 'admin' && currentView === 'home') {
      return <AdminDashboardPage onNavigate={handleNavigate} />;
    }

    switch (currentView) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'shop':
        return (
          <ShopPage
            initialCategory={viewParam}
            initialSearch={viewParam && !['All', 'Earrings', 'Necklaces', 'Rings', 'Bangles', 'Bracelets', 'Pendants', 'Anklets', 'Bridal Sets', 'Personalized Jewelry', 'Chokers', 'Nath / Nose Rings', 'Maang Tikka', 'Polymer Clay Earrings', 'Pearl Jewelry', 'Raw Gemstone Rings', 'Urdu Calligraphy Jewelry', 'Beaded Jewelry'].includes(viewParam) ? viewParam : undefined}
            onNavigate={handleNavigate}
          />
        );
      case 'product':
        return <ProductDetailPage slug={viewParam || 'prod-101'} onNavigate={handleNavigate} />;
      case 'shopfront':
        return <SellerShopPage slug={viewParam || 'noor-jewelry-studio'} onNavigate={handleNavigate} />;
      case 'become-a-seller':
        return <BecomeSellerPage onNavigate={handleNavigate} />;
      case 'custom-jewelry':
        return <CustomJewelryPage onNavigate={handleNavigate} />;
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'order-confirmation':
        return <OrderConfirmationPage orderId={viewParam || 'ZAV-1001'} onNavigate={handleNavigate} />;
      case 'account':
        return <CustomerAccountPage onNavigate={handleNavigate} />;
      case 'seller-dashboard':
        return <SellerDashboardPage onNavigate={handleNavigate} />;
      case 'admin-dashboard':
        return <AdminDashboardPage onNavigate={handleNavigate} />;
      case 'info':
        return <InfoPage type={viewParam || 'about'} onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-indigo-600 selection:text-white">
      <div>
        <AnnouncementBar />
        <Navbar currentView={currentView} onNavigate={handleNavigate} />
        <main>{renderPage()}</main>
      </div>
      <Footer onNavigate={handleNavigate} />
      <Toast />
    </div>
  );
};

export function App() {
  return (
    <MarketplaceProvider>
      <AppContent />
    </MarketplaceProvider>
  );
}

export default App;
