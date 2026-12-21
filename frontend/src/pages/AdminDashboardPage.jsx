import React, { useState, useEffect } from 'react';
import { 
  Users, DollarSign, ShieldCheck,
  CheckCircle2, Tag,
  LogOut, RefreshCw,
  Package, Edit3, X, Lock, Check, Image as ImageIcon, Link2
} from 'lucide-react';
import AdminClientDirectory from './AdminClientDirectory';
import AdminSeasonalPromotion from './AdminSeasonalPromotion';
import AdminFooterProducts from './AdminFooterProducts';
import AdminProductDetails from './AdminProductDetails';
import AdminPublishTemplate from './AdminPublishTemplate';
import AdminPortfolioLinks from './AdminPortfolioLinks';
import { preparePhoto } from '../data/preparePhoto';
import { curatedPresets, defaultProductImages } from '../data/productImages';

export default function AdminDashboardPage({ theme = 'dark', currentUser, onLogout, onProductChange, onFooterProductsSave, onSeasonalPromotionSave }) {
  const isDark = theme === 'dark';
  const isSuperAdmin = currentUser && currentUser.role === 'super_admin';

  const [activeTab, setActiveTab] = useState('pricing');
  const [adminProducts, setAdminProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  // Price Editing State (Super Admin Only)
  const [editingPriceProduct, setEditingPriceProduct] = useState(null);
  const [priceInput, setPriceInput] = useState('');
  const [savingPrice, setSavingPrice] = useState(false);

  // Photo Editing State (Admin Access)
  const [editingPhotoProduct, setEditingPhotoProduct] = useState(null);
  const [photoInput, setPhotoInput] = useState('');
  const [savingPhoto, setSavingPhoto] = useState(false);
  const [preparingPhoto, setPreparingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState('');

  const choosePhoto = async (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;

    setPhotoError('');
    setPreparingPhoto(true);
    try {
      setPhotoInput(await preparePhoto(file, 768));
    } catch (error) {
      setPhotoError(error instanceof Error && error.name === 'Error' ? error.message : 'This image could not be opened.');
    } finally {
      setPreparingPhoto(false);
    }
  };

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

  // Save Product Price (Super Admin Only)
  const handleSavePrice = async (e) => {
    e.preventDefault();
    if (!isSuperAdmin) {
      alert('Permission denied: Only Super Administrator can modify product prices.');
      return;
    }
    const val = Number(priceInput);
    if (isNaN(val) || val < 0) {
      alert('Please enter a valid price in LKR.');
      return;
    }
    setSavingPrice(true);
    try {
      const token = localStorage.getItem('raxwo_token');
      if (!token) {
        alert('Authentication required: Please sign in as Super Administrator (admin@raxwo.lk).');
        return;
      }
      const res = await fetch(`/api/products/${editingPriceProduct.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ priceLKR: val })
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw new Error('Your administrative session has expired or is unauthorized. Only Super Administrator can update prices.');
        }
        throw new Error(data.message || 'Failed to update price');
      }

      setAdminProducts(prev => prev.map(p => p.id === editingPriceProduct.id ? { ...p, priceLKR: val } : p));
      setActionSuccess(`Price for ${editingPriceProduct.name} updated to LKR ${val.toLocaleString()}!`);
      setTimeout(() => setActionSuccess(''), 3000);
      setEditingPriceProduct(null);
    } catch (err) {
      alert(err.message || 'Failed to update price');
    } finally {
      setSavingPrice(false);
    }
  };

  // Save Product Photo (Admin Access)
  const handleSavePhoto = async (e) => {
    e.preventDefault();
    if (preparingPhoto || savingPhoto) return;
    const token = localStorage.getItem('raxwo_token');
    if (!token) {
      alert('Authentication required: Please sign in as an Administrator.');
      return;
    }
    const newImage = photoInput.trim();
    if (!newImage) {
      alert('Choose an image or enter an image URL.');
      return;
    }
    setSavingPhoto(true);
    try {
      const res = await fetch(`/api/products/${editingPhotoProduct.id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ image: newImage })
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          throw new Error('Your administrative session has expired or is unauthorized to modify photos.');
        }
        throw new Error(data.message || 'Failed to update photo');
      }

      setAdminProducts(prev => prev.map(p => p.id === editingPhotoProduct.id ? { ...p, image: newImage } : p));
      onProductChange?.(editingPhotoProduct.id, data.data);
      setActionSuccess(`Photo for ${editingPhotoProduct.name} updated successfully!`);
      setTimeout(() => setActionSuccess(''), 3000);
      setEditingPhotoProduct(null);
    } catch (err) {
      alert(err.message || 'Failed to update photo');
    } finally {
      setSavingPhoto(false);
    }
  };


  return (
    <div className="reference-section reference-tint reference-container min-h-screen">
      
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

      {/* Action Notification */}
      {actionSuccess && (
        <div className="mt-4 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{actionSuccess}</span>
        </div>
      )}

      {/* Error Alert */}
      {error && (
        <div className="mt-4 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold flex items-center justify-between gap-2 animate-fadeIn">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-red-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div role="group" aria-label="Admin sections" className="mt-6 flex flex-wrap gap-2 border-b border-brand-border pb-3">
        {[
          { id: 'pricing', label: 'Product Pricing', icon: DollarSign, badge: adminProducts.length },
          { id: 'portfolio', label: 'Portfolio Links', icon: Link2 },
          ...(isSuperAdmin ? [
            { id: 'footer-products', label: 'Footer Products', icon: Link2 },
            { id: 'homepage-product-logos', label: 'Homepage Product Logos', icon: ImageIcon },
            { id: 'seasonal-promotion', label: 'Homepage Offer Banner', icon: Tag },
            { id: 'client-directory', label: 'Our Clients', icon: Users },
            { id: 'leadership-directory', label: 'Leadership Team', icon: Users },
            { id: 'publish-portfolio', label: 'Add Portfolio', icon: ImageIcon },
            { id: 'publish-plan', label: 'Add Pricing Plan', icon: DollarSign },
            { id: 'publish-product', label: 'Add Software Product', icon: Package },
            { id: 'product-details', label: 'Product Detail Pages', icon: Package },
          ] : [])
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isActive 
                  ? 'bg-brand-primary text-white shadow-sm font-bold'
                  : isDark 
                    ? 'bg-slate-900/60 text-slate-400 hover:text-white border border-slate-800' 
                    : 'bg-white text-brand-muted hover:text-brand-ink border border-brand-border'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white font-bold' : 'bg-slate-800 text-slate-300'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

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

      {/* PRODUCT PRICING MANAGEMENT (Super Admin Only to change prices) */}
      {activeTab === 'pricing' && (
        <div className="mt-8 space-y-6 animate-fadeIn">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-link/10 text-brand-accent border border-brand-border mb-2">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Commercial Price Control</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">
                <span className={isDark ? 'text-white' : 'text-brand-ink'}>Product </span>
                <span className="text-brand-accent">Pricing Manager</span>
              </h2>
              <p className={`text-xs mt-1 ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
                {isSuperAdmin 
                  ? 'Set and update commercial prices in LKR. Changes immediately update the live marketplace and customer checkout.' 
                  : 'View commercial pricing across all ERP solutions. Price modifications require Super Administrator credentials.'}
              </p>
            </div>

            <div>
              {isSuperAdmin ? (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Price Modification Authorized</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  <Lock className="w-4 h-4 text-amber-400" />
                  <span>View Only (Super Admin Required)</span>
                </div>
              )}
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminProducts.map(prod => (
              <div 
                key={prod.id} 
                className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isDark ? 'bg-[#0c101d] border-slate-800 hover:border-slate-700' : 'bg-white border-brand-border shadow-sm hover:shadow-md'
                }`}
              >
                {/* Image Banner */}
                <div className="relative w-full h-44 bg-slate-950 overflow-hidden">
                  <img 
                    src={prod.image || defaultProductImages[prod.id] || 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80'} 
                    alt={prod.name} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                  {/* Change Photo Pill Button */}
                  <button
                    onClick={() => {
                      setPhotoError('');
                      setEditingPhotoProduct(prod);
                      setPhotoInput(prod.image || defaultProductImages[prod.id] || '');
                    }}
                    title="Change product photo"
                    className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-black/75 hover:bg-brand-link text-white border border-white/20 transition-all flex items-center gap-1.5 backdrop-blur-md cursor-pointer shadow-md"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Change Photo</span>
                  </button>

                  <span className="absolute top-3 right-3 text-[10px] font-bold uppercase px-3 py-1 rounded-full bg-brand-link text-white shadow-sm">
                    {prod.category}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-white font-extrabold text-lg block">{prod.name}</span>
                    <span className="text-cyan-300 text-xs font-medium block truncate">{prod.subtitle}</span>
                  </div>
                </div>

                {/* Details & Actions */}
                <div className="p-5 flex items-center justify-between gap-3">
                  <div>
                    <span className={`text-[10px] uppercase font-bold tracking-wider block ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
                      Commercial Price (LKR)
                    </span>
                    <span className="text-xl font-black text-brand-accent block mt-0.5">
                      LKR {Number(prod.priceLKR || 75000).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setPhotoError('');
                        setEditingPhotoProduct(prod);
                        setPhotoInput(prod.image || defaultProductImages[prod.id] || '');
                      }}
                      title="Update product photo"
                      className={`p-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1 cursor-pointer ${
                        isDark 
                          ? 'border-slate-700 bg-slate-900/80 text-slate-300 hover:border-[#0094ff] hover:text-brand-accent'
                          : 'border-slate-300 bg-brand-tint text-slate-700 hover:border-[#0094ff] hover:text-brand-accent'
                      }`}
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>

                    {isSuperAdmin ? (
                      <button
                        onClick={() => {
                          setEditingPriceProduct(prod);
                          setPriceInput(String(prod.priceLKR || 75000));
                        }}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-link text-white shadow-md shadow-brand-primary/15 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Change Price</span>
                      </button>
                    ) : (
                      <span className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 text-slate-400 border border-slate-700/60 inline-flex items-center gap-1.5">
                        <Lock className="w-3 h-3" />
                        <span>Price Locked</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Price Edit Modal (Super Admin Only) */}
      {editingPriceProduct && isSuperAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className={`w-full max-w-md p-6 sm:p-7 rounded-3xl border shadow-2xl ${
            isDark ? 'bg-[#0c101d] border-slate-700 text-white' : 'bg-white border-brand-border text-brand-ink'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-5">
              <div>
                <span className="text-[11px] font-bold text-brand-accent uppercase tracking-wider block">Price Update</span>
                <h3 className="text-base sm:text-lg font-extrabold">{editingPriceProduct.name}</h3>
              </div>
              <button 
                onClick={() => setEditingPriceProduct(null)} 
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePrice} className="space-y-4">
              <div>
                <label className={`block text-xs font-bold mb-1.5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  New Commercial Base Price (LKR)
                </label>
                <div className="relative flex items-center">
                  <span className="absolute left-3.5 text-xs font-bold text-slate-400">LKR</span>
                  <input 
                    type="number"
                    min="0"
                    step="500"
                    required
                    value={priceInput}
                    onChange={e => setPriceInput(e.target.value)}
                    className={`w-full pl-14 pr-4 py-3 rounded-xl text-base font-extrabold border focus:outline-none transition-all ${
                      isDark 
                        ? 'bg-slate-900 border-slate-700 text-white focus:border-[#0094ff] focus:ring-1 focus:ring-[#0094ff]' 
                        : 'bg-brand-tint border-slate-300 text-brand-ink focus:border-[#0094ff] focus:ring-1 focus:ring-[#0094ff]'
                    }`}
                  />
                </div>
              </div>

              {/* Quick +/- adjustment buttons */}
              <div>
                <span className={`block text-[11px] font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
                  Quick Adjustment:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[-10000, -5000, 5000, 10000].map(diff => (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => {
                        const current = Number(priceInput) || Number(editingPriceProduct.priceLKR) || 0;
                        setPriceInput(String(Math.max(0, current + diff)));
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        diff > 0 
                          ? 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10' 
                          : 'border-red-500/30 text-red-400 hover:bg-red-500/10'
                      }`}
                    >
                      {diff > 0 ? `+${diff.toLocaleString()}` : diff.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-brand-link/10 border border-brand-border flex items-center justify-between text-xs">
                <span className="text-slate-400">Effective New Price:</span>
                <span className="text-base font-black text-brand-accent">
                  LKR {Number(priceInput || 0).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingPriceProduct(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPrice}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-link text-white shadow-lg shadow-brand-primary/15 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {savingPrice ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>Save New Price</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Photo Edit Modal (Admin Control) */}
      {editingPhotoProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className={`w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:p-7 rounded-3xl border shadow-2xl ${
            isDark ? 'bg-[#0c101d] border-slate-700 text-white' : 'bg-white border-brand-border text-brand-ink'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-5">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-brand-link text-white shadow-md shadow-brand-primary/15">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold">Change Product Photo</h3>
                  <p className="text-xs text-slate-400">{editingPhotoProduct.name}</p>
                </div>
              </div>
              <button 
                disabled={preparingPhoto || savingPhoto}
                onClick={() => setEditingPhotoProduct(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePhoto} className="space-y-4">
              {/* Live Preview */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-400">
                  Live Photo Preview
                </label>
                <div className="w-full h-44 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative">
                  {photoInput ? (
                    <img 
                      src={photoInput} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => { 
                        e.target.onerror = null; 
                        e.target.src = 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80'; 
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-brand-muted text-xs">
                      <ImageIcon className="w-8 h-8 mb-1 text-brand-muted" />
                      <span>Upload an image, paste a URL, or choose a preset</span>
                    </div>
                  )}
                  <div className="absolute bottom-2.5 left-3 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-mono">
                    {editingPhotoProduct.name} Preview
                  </div>
                </div>
              </div>

              <label className="block text-xs font-semibold">
                Upload from device
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  disabled={preparingPhoto || savingPhoto}
                  onChange={choosePhoto}
                  className="mt-1.5 block w-full rounded-xl border border-brand-border p-2 text-xs"
                />
              </label>
              {preparingPhoto && <p role="status" className="text-xs">Preparing photo…</p>}
              {photoInput.startsWith('data:image/') && <p className="text-xs">Device photo selected</p>}
              {photoError && <p role="alert" className="text-xs text-red-600">{photoError}</p>}

              {/* Input URL */}
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Image / Photo URL:
                </label>
                <input
                  type="text"
                  value={photoInput.startsWith('data:image/') ? '' : photoInput}
                  disabled={preparingPhoto || savingPhoto}
                  onChange={e => { setPhotoError(''); setPhotoInput(e.target.value); }}
                  placeholder="https://images.unsplash.com/photo-..."
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs focus:outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-900 border border-slate-700 text-white focus:border-[#0094ff]' 
                      : 'bg-brand-tint border border-slate-300 text-brand-ink focus:border-[#0094ff]'
                  }`}
                />
              </div>

              {/* Curated Presets */}
              <div>
                <label className="block text-xs font-semibold mb-2">
                  Or pick from curated ERP presets:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto pr-1">
                  {curatedPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={preparingPhoto || savingPhoto}
                      onClick={() => { setPhotoError(''); setPhotoInput(preset.url); }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-left truncate transition-colors cursor-pointer border ${
                        photoInput === preset.url
                          ? 'bg-brand-link text-white border-[#0094ff] font-bold'
                          : isDark
                            ? 'bg-slate-900/90 text-slate-300 border-slate-800 hover:bg-slate-800'
                            : 'bg-slate-100 text-slate-700 border-brand-border hover:bg-slate-200'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  disabled={preparingPhoto || savingPhoto}
                  onClick={() => setEditingPhotoProduct(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={preparingPhoto || savingPhoto}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-brand-primary hover:bg-brand-link text-white shadow-md shadow-brand-primary/15 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {savingPhoto ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>{savingPhoto ? 'Saving Photo...' : 'Update Product Photo'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
