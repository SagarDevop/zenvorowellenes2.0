import React, { useState } from 'react';
import { X, Cross, Pill, MapPin, Phone, Building2, ShieldCheck, CheckCircle2, Send, MessageCircle } from 'lucide-react';

export const ChemistModal = ({ isOpen, onClose }) => {
  const [storeName, setStoreName] = useState('');
  const [cityPincode, setCityPincode] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      // Auto-reset after a few seconds
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  const whatsappTradeUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hello ZENVORO Team, I am a Chemist / Medical Store owner interested in retail distribution and wholesale supply of ZENVORO Wellness Gummies.'
  )}`;

  return (
    <div className="zenvoro-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="zenvoro-chemist-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="zenvoro-chemist-modal-header">
          <div className="zenvoro-chemist-modal-title-row">
            <div className="zenvoro-chemist-modal-badge">
              <Cross size={18} color="#FFFFFF" strokeWidth={2.6} />
            </div>
            <div>
              <h3 className="zenvoro-chemist-modal-title">Chemist &amp; Pharmacy Network</h3>
              <p className="zenvoro-chemist-modal-sub">Authorized Medical Stores &amp; Retail Pharmacies</p>
            </div>
          </div>
          <button
            type="button"
            className="zenvoro-chemist-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={20} color="#2C1E18" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="zenvoro-chemist-modal-body">
          {/* Trust Highlights */}
          <div className="zenvoro-chemist-pills-row">
            <div className="zenvoro-chemist-pill-tag">
              <ShieldCheck size={14} color="#10B981" />
              <span>100% Pectin Vegan</span>
            </div>
            <div className="zenvoro-chemist-pill-tag">
              <CheckCircle2 size={14} color="#10B981" />
              <span>FSSAI &amp; Ayush Certified</span>
            </div>
            <div className="zenvoro-chemist-pill-tag">
              <Building2 size={14} color="#10B981" />
              <span>GST Trade Invoices</span>
            </div>
          </div>

          {/* Action 1: Direct WhatsApp Desk for Medical Stores */}
          <div className="zenvoro-chemist-wa-card">
            <div className="zenvoro-chemist-wa-left">
              <span className="zenvoro-chemist-wa-badge">Medical Store Desk</span>
              <h4 className="zenvoro-chemist-wa-title">Chemist Wholesale &amp; Supply</h4>
              <p className="zenvoro-chemist-wa-desc">
                Instant wholesale margins, retail display stands, and pan-India express replenishment for registered medical stores.
              </p>
            </div>
            <a
              href={whatsappTradeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="zenvoro-chemist-wa-btn"
            >
              <MessageCircle size={16} />
              <span>Chat with Chemist Desk</span>
            </a>
          </div>

          {/* Action 2: Quick Callback Form for Retail Chemists */}
          <div className="zenvoro-chemist-form-box">
            <h4 className="zenvoro-chemist-form-title">
              <Pill size={16} color="#10B981" />
              <span>Stock ZENVORO at your Medical Store</span>
            </h4>

            {submitted ? (
              <div className="zenvoro-chemist-success">
                <CheckCircle2 size={24} color="#10B981" />
                <p>Thank you! Our pharmacy trade manager will contact your medical store within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="zenvoro-chemist-form">
                <div className="zenvoro-chemist-field">
                  <label htmlFor="chemist-store-name">Medical Store / Pharmacy Name</label>
                  <input
                    id="chemist-store-name"
                    type="text"
                    placeholder="e.g. Apollo / Sanjivani Medical Store"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    required
                  />
                </div>

                <div className="zenvoro-chemist-field-row">
                  <div className="zenvoro-chemist-field">
                    <label htmlFor="chemist-city">City / Pincode</label>
                    <input
                      id="chemist-city"
                      type="text"
                      placeholder="e.g. Mumbai 400001"
                      value={cityPincode}
                      onChange={(e) => setCityPincode(e.target.value)}
                      required
                    />
                  </div>

                  <div className="zenvoro-chemist-field">
                    <label htmlFor="chemist-phone">Contact Phone Number</label>
                    <input
                      id="chemist-phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="zenvoro-chemist-submit-btn">
                  <Send size={15} />
                  <span>Request Chemist Trade Callback</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChemistModal;
