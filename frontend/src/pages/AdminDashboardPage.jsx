import React, { useState, useEffect } from 'react';
import { Users, DollarSign, ShieldCheck, Tag, LogOut, RefreshCw, Package, X, Image as ImageIcon, Link2 } from 'lucide-react';
import AdminClientDirectory from './AdminClientDirectory';
import AdminSeasonalPromotion from './AdminSeasonalPromotion';
import AdminFooterProducts from './AdminFooterProducts';
import AdminProductDetails from './AdminProductDetails';
import AdminPublishTemplate from './AdminPublishTemplate';
import AdminPortfolioLinks from './AdminPortfolioLinks';

export default function AdminDashboardPage({ theme = 'dark', currentUser, onLogout, onProductChange, onFooterProductsSave, onSeasonalPromotionSave }) {
  const isDark = theme === 'dark';
  const isSuperAdmin = currentUser && currentUser.role === 'super_admin';

  const [activeTab, setActiveTab] = useState(isSuperAdmin ? 'publish-product' : 'portfolio');
  const [adminProducts, setAdminProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const getAuthHeaders = () => {
    const token = localStorage.getItem('raxwo_token') || '';
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
  };

  // Fetch admin data
  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Could not load the product catalog.');
      const result = await response.json();
      if (!Array.isArray(result.data)) throw new Error('Could not load the product catalog.');
      setAdminProducts(result.data);
    } catch (err) {
      setError(err.message || 'Error connecting to admin endpoints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <div className="admin-dashboard reference-section reference-tint reference-container min-h-screen">
      
      {/* Top Admin Header matching site-wide style */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-border pb-6">
        <div>
          {/* Solid Capsule Pill Badge */}
          <div className="reference-label inline-flex! items-center gap-2">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 text-brand-accent" />
            <span>Raxwo Enterprise Backoffice</span>
          </div>

          {/* Two-Tone Heading */}
          <h1 className="reference-title">
            <span className={isDark ? 'text-white' : 'text-brand-ink'}>Admin &amp; Backoffice </span>
            <span className="reference-accent inline">Portal</span>
          </h1>
          <p className={`text-xs sm:text-sm mt-1.5 ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
            Logged in as <span className="font-semibold text-brand-link">{currentUser?.name || 'Administrator'}</span>{' '}
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ml-1 ${
              isSuperAdmin 
                ? 'border border-brand-border bg-brand-soft text-brand-link'
                : 'border border-brand-border bg-brand-tint text-brand-ink'
            }`}>
              {isSuperAdmin ? 'Super Administrator' : 'Sales Admin'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={fetchAdminData}
            className={`p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
              isDark 
                ? 'border-slate-800 hover:border-[#0094ff]/40 hover:text-brand-accent text-slate-300'
                : 'border-slate-300 hover:border-[#0094ff] hover:text-brand-accent text-slate-700 bg-white'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button type="button" onClick={onLogout} className="reference-button mt-0! gap-2">
            <LogOut aria-hidden="true" className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mt-4 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center justify-between gap-2 animate-fadeIn">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-red-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <nav aria-label="Admin sections" className="admin-nav-panel mt-6 grid gap-4 p-4 md:grid-cols-3">
        {[
          { label: 'Catalog', tabs: [
            { id: 'publish-product', label: 'Software Products', icon: Package },
            { id: 'product-details', label: 'Product Detail Pages', icon: Package },
            { id: 'publish-plan', label: 'Pricing Plans', icon: DollarSign },
          ] },
          { label: 'Portfolio and people', tabs: [
            { id: 'publish-portfolio', label: 'Portfolio Projects', icon: ImageIcon },
            { id: 'portfolio', label: 'Portfolio Links', icon: Link2 },
            { id: 'client-directory', label: 'Our Clients', icon: Users },
            { id: 'leadership-directory', label: 'Leadership Team', icon: Users },
          ] },
          { label: 'Homepage and footer', tabs: [
            { id: 'homepage-product-logos', label: 'Homepage Product Logos', icon: ImageIcon },
            { id: 'seasonal-promotion', label: 'Homepage Offer Banner', icon: Tag },
            { id: 'footer-products', label: 'Footer Products', icon: Link2 },
          ] },
        ].map(group => {
          const tabs = group.tabs.filter(tab => isSuperAdmin || tab.id === 'portfolio');
          if (!tabs.length) return null;
          return (
            <div key={group.label} className="space-y-2">
              <p className="admin-nav-label">{group.label}</p>
              <div className="flex flex-wrap gap-2 md:flex-col md:items-start">
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button type="button" key={id} aria-pressed={activeTab === id} className="admin-nav-button"
                    onClick={() => setActiveTab(id)}>
                    <Icon aria-hidden="true" size={16} /> {label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      {activeTab === 'portfolio' && <AdminPortfolioLinks getAuthHeaders={getAuthHeaders} />}

      {isSuperAdmin && activeTab === 'homepage-product-logos' && (
        <AdminClientDirectory productLogos getAuthHeaders={getAuthHeaders} />
      )}

      {isSuperAdmin && activeTab === 'leadership-directory' && (
        <AdminClientDirectory leadership getAuthHeaders={getAuthHeaders} />
      )}

      {isSuperAdmin && activeTab === 'client-directory' && (
        <AdminClientDirectory getAuthHeaders={getAuthHeaders} />
      )}

      {isSuperAdmin && activeTab === 'seasonal-promotion' && (
        <AdminSeasonalPromotion getAuthHeaders={getAuthHeaders} onSave={onSeasonalPromotionSave} />
      )}

      {isSuperAdmin && activeTab === 'footer-products' && (
        <AdminFooterProducts products={adminProducts} getAuthHeaders={getAuthHeaders} onSave={onFooterProductsSave} />
      )}

      {isSuperAdmin && activeTab === 'product-details' && (
        <AdminProductDetails products={adminProducts} theme={theme} getAuthHeaders={getAuthHeaders}
          onProductChange={(id, product) => {
            setAdminProducts(current => current.map(item => item.id === id ? product : item));
            onProductChange(id, product);
          }} />
      )}

      {isSuperAdmin && activeTab.startsWith('publish-') && (
        <AdminPublishTemplate
          key={activeTab}
          kind={activeTab.slice('publish-'.length)}
          products={adminProducts}
          theme={theme}
          getAuthHeaders={getAuthHeaders}
          onProductChange={(id, product) => {
            setAdminProducts(products => {
              if (!product) return products.filter(item => item.id !== id);
              if (products.some(item => item.id === id)) return products.map(item => item.id === id ? product : item);
              return [...products, product];
            });
            onProductChange(id, product);
          }}
        />
      )}

    </div>
  );
}
