import React, { useState } from 'react';
import { Cross, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SearchOverlay } from '../search/SearchOverlay';
import { ChemistModal } from '../ui/ChemistModal';

export const Header = ({ onSearch, searchQuery = '' }) => {
  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChemistModalOpen, setIsChemistModalOpen] = useState(false);

  return (
    <header className="zenvoro-app-header">
      {/* 1. Top Bar: Leaf Logo + ZENVORO WELLNESS + Chemist Button */}
      <div className="zenvoro-header-top">
        <div className="zenvoro-brand-wrapper" onClick={() => navigate('/')}>
          <img
            src="/images/leaf_logo.png"
            alt="ZENVORO Leaf"
            className="zenvoro-leaf-icon"
          />
          <div className="zenvoro-brand-text-col">
            <span className="zenvoro-brand-title">ZENVORO</span>
            <span className="zenvoro-brand-subtitle">WELLNESS</span>
          </div>
        </div>

        <div className="zenvoro-header-actions">
          {/* Chemist / Medical Store Button */}
          <button
            type="button"
            className="zenvoro-static-chemist-btn"
            onClick={() => setIsChemistModalOpen(true)}
            aria-label="Chemist & Medical Stores"
            title="Chemist & Medical Stores"
          >
            <div className="zenvoro-static-chemist-badge">
              <Cross size={12} color="#FFFFFF" strokeWidth={2.8} />
            </div>
            <span className="zenvoro-static-chemist-label">Chemist</span>
          </button>
        </div>
      </div>

      {/* 2. Clean Pill Search Input */}
      <div className="zenvoro-search-wrapper">
        <div
          className="zenvoro-search-pill"
          onClick={() => setIsSearchOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setIsSearchOpen(true);
          }}
        >
          <Search size={18} color="#9C9187" className="zenvoro-search-ico" />
          <input
            type="text"
            className="zenvoro-search-input"
            placeholder="Search for Gummies, Wellness & more..."
            value={searchQuery}
            readOnly
            onClick={(e) => {
              e.stopPropagation();
              setIsSearchOpen(true);
            }}
          />
        </div>
      </div>

      {/* Chemist & Pharmacy Modal */}
      <ChemistModal
        isOpen={isChemistModalOpen}
        onClose={() => setIsChemistModalOpen(false)}
      />

      {/* Full Screen Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        initialQuery={searchQuery}
      />
    </header>
  );
};

export default Header;
