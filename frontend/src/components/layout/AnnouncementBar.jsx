import React, { useState } from 'react';
import { Sparkles, Truck, Tag, X, Copy, Check } from 'lucide-react';
import { useCartWishlist } from '../../context/CartWishlistContext';

export const AnnouncementBar = () => {
  const [copied, setCopied] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const { showToast } = useCartWishlist();

  if (!isVisible) return null;

  const handleCopyCode = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText('GAURAV5');
    setCopied(true);
    showToast('Coupon GAURAV5 copied! 5% extra savings applied.');
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="zenvoro-announcement-bar"
      style={{
        background: '#38251E',
        color: '#FAF7F0',
        padding: '9px 16px',
        fontSize: '12px',
        letterSpacing: '0.04em',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 50,
        borderBottom: '1px solid rgba(167, 123, 91, 0.25)'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          textAlign: 'center',
          maxWidth: '1200px',
          width: '100%'
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
          <Sparkles size={13} color="#A77B5B" />
          <span>FESTIVE WELLNESS SPECIAL</span>
        </span>

        <span style={{ opacity: 0.5 }}>•</span>

        <span>
          Use code{' '}
          <button
            onClick={handleCopyCode}
            style={{
              background: 'rgba(167, 123, 91, 0.25)',
              border: '1px dashed #A77B5B',
              color: '#FAF7F0',
              padding: '2px 8px',
              borderRadius: '4px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              marginLeft: '4px',
              marginRight: '4px',
              transition: 'all 0.2s ease'
            }}
            title="Click to copy coupon code"
          >
            <span>GAURAV5</span>
            {copied ? <Check size={11} color="#A77B5B" /> : <Copy size={11} color="#A77B5B" />}
          </button>{' '}
          for Extra 5% OFF
        </span>

        <span style={{ opacity: 0.5 }}>•</span>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', opacity: 0.9 }}>
          <Truck size={13} color="#A77B5B" />
          <span>Free Express Shipping Across PAN India</span>
        </span>
      </div>

      <button
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss Announcement"
        style={{
          position: 'absolute',
          right: '12px',
          background: 'transparent',
          border: 'none',
          color: '#FAF7F0',
          opacity: 0.6,
          cursor: 'pointer',
          padding: '4px',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <X size={14} />
      </button>
    </div>
  );
};
