import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail, Phone, MapPin, Send, Check, Heart, Sparkles, Leaf } from 'lucide-react';
import { useCartWishlist } from '../../context/CartWishlistContext';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useCartWishlist();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address');
      return;
    }
    setSubscribed(true);
    showToast('Welcome to the ZENVORO Wellness Circle! Enjoy 5% off your first order.');
    setEmail('');
  };

  return (
    <footer
      className="zenvoro-global-footer"
      style={{
        backgroundColor: '#38251E',
        color: '#FAF7F0',
        padding: '64px 24px 36px 24px',
        borderTop: '1px solid rgba(167, 123, 91, 0.3)',
        marginTop: 'auto'
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '40px',
          marginBottom: '48px'
        }}
      >
        {/* Col 1: Brand & Philosophy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img
              src="/images/logo.png"
              alt="ZENVORO Wellness"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '1.5px solid #A77B5B'
              }}
            />
            <div>
              <span
                style={{
                  fontSize: '22px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  fontFamily: 'Playfair Display, Georgia, serif',
                  color: '#FAF7F0',
                  display: 'block',
                  lineHeight: 1
                }}
              >
                ZENVORO
              </span>
              <span
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  color: '#A77B5B',
                  fontWeight: 600,
                  textTransform: 'uppercase'
                }}
              >
                Wellness Maison
              </span>
            </div>
          </div>

          <p
            style={{
              fontSize: '13.5px',
              color: '#D4C3B3',
              lineHeight: 1.7,
              margin: 0
            }}
          >
            Where authentic Himalayan Ayurvedic wisdom meets modern bioavailability. Premium functional gummies crafted with pure Himalayan Shilajit, BioPerine® Ashwagandha, and vital multivitamins.
          </p>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(167, 123, 91, 0.15)',
              border: '1px solid rgba(167, 123, 91, 0.35)',
              padding: '6px 14px',
              borderRadius: '24px',
              fontSize: '11.5px',
              color: '#FAF7F0',
              fontWeight: 600,
              width: 'fit-content'
            }}
          >
            <Leaf size={14} color="#A77B5B" />
            <span>100% Vegetarian &amp; Gelatin-Free</span>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div>
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: '#FAF7F0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '18px',
              fontFamily: 'Playfair Display, Georgia, serif'
            }}
          >
            Navigation
          </h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '11px',
              fontSize: '13.5px'
            }}
          >
            <li>
              <Link to="/" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Shop All Gummies
              </Link>
            </li>
            <li>
              <Link to="/about-us" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                About Our Philosophy
              </Link>
            </li>
            <li>
              <Link to="/contact" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Contact &amp; Support
              </Link>
            </li>
            <li>
              <Link to="/account" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                My Account
              </Link>
            </li>
            <li>
              <Link to="/track-order" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Track Live Order
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Legal & Policies */}
        <div>
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: '#FAF7F0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '18px',
              fontFamily: 'Playfair Display, Georgia, serif'
            }}
          >
            Policies &amp; Trust
          </h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '11px',
              fontSize: '13.5px'
            }}
          >
            <li>
              <Link to="/terms-and-conditions" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/refund-policy" style={{ color: '#D4C3B3', transition: 'color 0.2s' }}>
                Refund &amp; Return Policy
              </Link>
            </li>
            <li>
              <span style={{ color: '#D4C3B3', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ShieldCheck size={14} color="#A77B5B" />
                <span>NABL Lab Tested &amp; Certified</span>
              </span>
            </li>
            <li>
              <span style={{ color: '#D4C3B3', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} color="#A77B5B" />
                <span>Purity &amp; Potency Guaranteed</span>
              </span>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter & Contact */}
        <div>
          <h4
            style={{
              fontSize: '14px',
              fontWeight: 700,
              color: '#FAF7F0',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '18px',
              fontFamily: 'Playfair Display, Georgia, serif'
            }}
          >
            Join The Circle
          </h4>
          <p style={{ fontSize: '13px', color: '#D4C3B3', lineHeight: 1.6, marginBottom: '14px' }}>
            Subscribe for exclusive wellness rituals, Ayurvedic health insights, and private promotions.
          </p>

          <form onSubmit={handleSubscribe} style={{ marginBottom: '20px' }}>
            <div
              style={{
                display: 'flex',
                background: 'rgba(250, 247, 240, 0.08)',
                border: '1px solid rgba(167, 123, 91, 0.4)',
                borderRadius: '8px',
                overflow: 'hidden',
                padding: '3px'
              }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  padding: '10px 12px',
                  color: '#FAF7F0',
                  fontSize: '13px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  background: '#A77B5B',
                  color: '#FAF7F0',
                  border: 'none',
                  padding: '0 16px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label="Subscribe"
              >
                {subscribed ? <Check size={16} /> : <Send size={15} />}
              </button>
            </div>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#D4C3B3' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Mail size={14} color="#A77B5B" />
              <span>support@zenvoro.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Phone size={14} color="#A77B5B" />
              <span>+91 90566 06053</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <MapPin size={14} color="#A77B5B" style={{ marginTop: '2px', flexShrink: 0 }} />
              <span>ZENVORO Maison, Connaught Place, New Delhi 110001</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Attribution */}
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          paddingTop: '24px',
          borderTop: '1px solid rgba(167, 123, 91, 0.2)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          fontSize: '12px',
          color: '#B09E8F'
        }}
      >
        <div>
          © {new Date().getFullYear()} ZENVORO Wellness. All Rights Reserved. Crafted with pure intention.
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/terms-and-conditions" style={{ color: '#B09E8F', textDecoration: 'none' }}>Terms</Link>
          <Link to="/privacy-policy" style={{ color: '#B09E8F', textDecoration: 'none' }}>Privacy</Link>
          <Link to="/refund-policy" style={{ color: '#B09E8F', textDecoration: 'none' }}>Refunds</Link>
        </div>
      </div>
    </footer>
  );
};
