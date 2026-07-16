import { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import DashboardView from './components/views/DashboardView';
import ProductsView from './components/views/ProductsView';
import CategoriesView from './components/views/CategoriesView';
import OrdersView from './components/views/OrdersView';
import CustomersView from './components/views/CustomersView';
import SettingsView from './components/views/SettingsView';
import StaffView from './components/views/StaffView';
import PostCategoriesView from './components/views/PostCategoriesView';
import PostsView from './components/views/PostsView';
import BannersView from './components/views/BannersView';
import AddProductModal from './components/modals/AddProductModal';
import AdminLogin from './components/auth/AdminLogin';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [isAddProductModalOpen, setAddProductModalOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    // Check initial auth state
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }

    // Listen for auth failures from axios interceptor
    const handleAuthFailed = () => {
      setIsAuthenticated(false);
    };

    window.addEventListener('auth-failed', handleAuthFailed);
    return () => {
      window.removeEventListener('auth-failed', handleAuthFailed);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setIsAuthenticated(false);
  };

  const role = localStorage.getItem('role') || '';
  const isSuperAdmin = role === 'ROLE_ADMIN' || role === 'ADMIN';
  const isSales = role === 'ROLE_SALES' || role === 'SALES';
  const isEditor = role === 'ROLE_EDITOR' || role === 'EDITOR';

  const canAccessSales = isSuperAdmin || isSales;
  const canAccessContent = isSuperAdmin || isEditor;
  const canAccessSystem = isSuperAdmin;

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'products':
        return canAccessSales ? <ProductsView onAddProduct={() => setAddProductModalOpen(true)} /> : <DashboardView />;
      case 'categories':
        return canAccessSales ? <CategoriesView /> : <DashboardView />;
      case 'orders':
        return canAccessSales ? <OrdersView /> : <DashboardView />;
      case 'customers':
        return canAccessSales ? <CustomersView /> : <DashboardView />;
      case 'posts':
        return canAccessContent ? <PostsView /> : <DashboardView />;
      case 'post-categories':
        return canAccessContent ? <PostCategoriesView /> : <DashboardView />;
      case 'banners':
        return canAccessContent ? <BannersView /> : <DashboardView />;
      case 'staff':
        return canAccessSystem ? <StaffView /> : <DashboardView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <>
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        isMobileOpen={isMobileOpen} 
        setIsMobileOpen={setIsMobileOpen} 
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <Header title={activeView} onOpenMobileMenu={() => setIsMobileOpen(true)} />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 lg:p-8 custom-scrollbar bg-tech-bg">
          {renderView()}
        </main>
      </div>

      <AddProductModal 
        isOpen={isAddProductModalOpen} 
        onClose={() => setAddProductModalOpen(false)} 
      />
    </>
  );
}

export default App;
