import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  Heart,
  MapPin,
  ChevronDown,
  Sparkles,
  User,
  Zap,
  Brain,
  Moon,
  Layers
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCartWishlist } from '../../context/CartWishlistContext';
import { useAuth } from '../../context/AuthContext';
import { SearchOverlay } from '../search/SearchOverlay';
import { AddressSelectModal } from '../ui/AddressSelectModal';

const CATEGORY_ITEMS = [
  { id: 'all', label: 'All Formulations', icon: Layers },
  { id: 'inner_power', label: 'Inner Power (Shilajit)', icon: Zap },
  { id: 'brain_focus', label: 'Brain & Focus (Ashwagandha)', icon: Brain },
  { id: 'deep_recovery', label: 'Deep Recovery (Multivitamin)', icon: Moon },
  { id: 'trio_ritual', label: 'The Gummy Trio', icon: Sparkles }
];

export const DesktopNav = ({ onSearch, onSwitchTab }) => {
  const { cartCount, wishlist, showToast } = useCartWishlist();
  const { user, selectedAddress } = useAuth();
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  const displayLocation = selectedAddress
    ? `${selectedAddress.city || selectedAddress.state} - ${selectedAddress.pincode}`
    : 'Select Location';

  const handleNav = (tab) => {
    if (onSwitchTab) {
      onSwitchTab(tab);
      return;
    }
    if (tab === 'home') navigate('/');
    else if (tab === 'cart') navigate('/cart');
    else if (tab === 'about') navigate('/about-us');
    else if (tab === 'categories') navigate('/categories');
  };

  return (
    <div className="desktop-header-wrapper">
      {/* 1. Main Top Header Bar */}
      <div className="desktop-nav-container">
        {/* Brand Logo & Location */}
        <div className="desktop-brand-group">
          <div
            className="desktop-brand-logo"
            onClick={() => handleNav('home')}
            style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <img 
              src="/images/logo.png" 
              alt="ZENVORO Logo" 
              style={{ width: '44px', height: '44px', objectFit: 'contain' }} 
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: '900', letterSpacing: '0.8px', color: '#38251E', lineHeight: 1.1, fontFamily: 'var(--font-serif)' }}>
                ZENVORO <span style={{ color: '#A77B5B' }}>WELLNESS</span>
              </span>
              <span style={{ fontSize: '0.62rem', fontWeight: '700', letterSpacing: '1.4px', color: '#654332', marginTop: '1px' }}>
                AYURVEDIC GUMMY RITUALS
              </span>
            </div>
          </div>

          <button
            type="button"
            className="delivery-location-btn"
            onClick={() => setIsAddressModalOpen(true)}
            title="Click to select or change delivery address"
          >
            <MapPin size={15} color="#654332" style={{ flexShrink: 0 }} />
            <div className="location-text-col">
              <span className="location-sub">Deliver to</span>
              <span className="location-name">{displayLocation}</span>
            </div>
            <ChevronDown size={14} color="#A77B5B" style={{ flexShrink: 0 }} />
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="desktop-search-bar">
          <div
            className="search-input-wrapper"
            onClick={() => setIsSearchOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setIsSearchOpen(true);
            }}
          >
            <Search size={18} className="search-icon" style={{ color: '#654332' }} />
            <input
              type="text"
              className="search-input"
              placeholder="Search for Shilajit, Ashwagandha, Multivitamin Gummies..."
              onFocus={() => setIsSearchOpen(true)}
              onClick={(e) => {
                e.stopPropagation();
                setIsSearchOpen(true);
              }}
              readOnly
            />
            <button
              type="button"
              className="search-submit-btn"
              style={{ background: '#38251E', color: '#FAF7F0' }}
              onClick={(e) => {
                e.stopPropagation();
                setIsSearchOpen(true);
              }}
            >
              Search
            </button>
          </div>
        </div>

        {/* Desktop Quick Nav Actions */}
        <div className="desktop-actions-group">
          <button
            type="button"
            className="desktop-nav-btn"
            onClick={() => navigate('/about-us')}
            title="Learn about ZENVORO purity and philosophy"
          >
            <span>About Us</span>
          </button>

          <button
            type="button"
            className="desktop-nav-btn"
            onClick={() => showToast(`Wishlist contains ${wishlist.size} saved formulations`)}
            title="Saved items in wishlist"
          >
            <div className="nav-icon-wrap">
              <Heart
                size={18}
                color={wishlist.size > 0 ? '#38251E' : '#654332'}
                fill={wishlist.size > 0 ? '#38251E' : 'none'}
              />
              {wishlist.size > 0 && (
                <span className="nav-badge-pill-count" style={{ background: '#38251E' }}>{wishlist.size}</span>
              )}
            </div>
            <span>Wishlist</span>
          </button>

          <button
            type="button"
            className="desktop-nav-btn desktop-cart-btn"
            onClick={() => handleNav('cart')}
            title="View Shopping Cart"
          >
            <div className="nav-icon-wrap">
              <ShoppingBag size={18} color="#38251E" />
              {cartCount > 0 && (
                <span className="nav-badge-pill-count cart" style={{ background: '#38251E' }}>{cartCount}</span>
              )}
            </div>
            <span>Cart</span>
          </button>

          <button
            type="button"
            className="desktop-nav-btn desktop-account-btn"
            onClick={() => navigate(user ? '/account' : '/login')}
            id="desktop-account-btn"
          >
            <User size={18} color="#38251E" />
            <span>{user ? user.name.split(' ')[0] : 'Sign In'}</span>
          </button>
        </div>
      </div>

      {/* 2. Desktop Category Sub-Navbar Strip */}
      <div className="desktop-category-bar">
        <div className="desktop-category-inner no-scrollbar">
          {CATEGORY_ITEMS.map((cat) => {
            const IconComp = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                className="desktop-category-pill"
                onClick={() => {
                  if (cat.id === 'all') navigate('/categories');
                  else navigate(`/categories?category=${cat.id}`, { state: { category: cat.id } });
                }}
              >
                <IconComp size={14} className="cat-pill-icon" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full Screen Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Address Selection Modal */}
      <AddressSelectModal
        isOpen={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
      />
    </div>
  );
};

export default DesktopNav;
