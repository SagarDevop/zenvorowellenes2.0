import React from 'react';
import { Home, LayoutGrid, Info, ShoppingCart, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { useAuth } from '../../context/AuthContext';

export const BottomNav = ({ activeTab: activeTabProp, onTabChange }) => {
  const { cartCount } = useCartWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  let activeTab = activeTabProp;
  if (!activeTab) {
    if (location.pathname === '/categories' || location.pathname === '/products') activeTab = 'products';
    else if (location.pathname === '/about' || location.pathname === '/about-us') activeTab = 'about';
    else if (location.pathname === '/cart') activeTab = 'cart';
    else if (location.pathname === '/account' || location.pathname === '/login' || location.pathname === '/signup') activeTab = 'account';
    else if (location.pathname === '/') activeTab = 'home';
    else activeTab = '';
  }

  const handleTabClick = (tabId) => {
    if (onTabChange) {
      onTabChange(tabId);
      return;
    }

    if (tabId === 'home') navigate('/');
    else if (tabId === 'products') navigate('/categories');
    else if (tabId === 'about') navigate('/about-us');
    else if (tabId === 'cart') navigate('/cart');
    else if (tabId === 'account') navigate(user ? '/account' : '/login');
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'products', label: 'Products', icon: LayoutGrid },
    { id: 'about', label: 'About', icon: Info },
    { id: 'cart', label: 'Cart', icon: ShoppingCart, badge: cartCount },
    { id: 'account', label: 'Account', icon: User }
  ];

  return (
    <nav className="zenvoro-bottom-bar" aria-label="Bottom Navigation">
      <div className="zenvoro-bottom-inner">
        {navItems.map((item) => {
          const IconComp = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              className={`zenvoro-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => handleTabClick(item.id)}
            >
              <div className="zenvoro-nav-icon-wrap">
                <IconComp
                  size={22}
                  color={isActive ? '#2C1E18' : '#8F7565'}
                  strokeWidth={isActive ? 2.4 : 1.8}
                />
                {item.badge !== undefined && item.badge !== null && item.badge > 0 && (
                  <span className="zenvoro-nav-cart-badge">{item.badge}</span>
                )}
              </div>
              <span className="zenvoro-nav-label">{item.label}</span>
              {isActive && <div className="zenvoro-nav-active-bar" />}
            </button>
          );
        })}
      </div>

      {/* Modern Home Indicator Pill */}
      <div className="zenvoro-home-pill" aria-hidden="true" />
    </nav>
  );
};

export default BottomNav;
