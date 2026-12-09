import React, { useState } from 'react';
import { 
  ArrowRight, 
  Check, 
  Edit3, 
  ShieldCheck, 
  Plus, 
  Minus, 
  ShoppingBag,
  CheckCircle2,
  Package,
  X
} from 'lucide-react';

const orderPanel = 'rounded-[10px] border border-[var(--section-border)] bg-[var(--section-surface)] shadow-[0_6px_26px_#1b143512]';

export default function OrderCheckoutPage({ 
  cartItem, 
  onBackToHome, 
  onBackToProducts, 
  onEditCustomization,
  onProceedToCheckout,
  onContinueToCustomer,
  currency = 'LKR', 
  onCurrencyChange, 
  currencyRates,
  theme = 'dark',
  lang = 'en'
}) {
  const [quantity, setQuantity] = useState(1);
  const [isRemoved, setIsRemoved] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    name: 'Nimal Perera',
    phone: '077 123 4567',
    email: 'nimal@gmail.com',
    paymentMethod: 'Bank Transfer'
  });

  const isDark = theme === 'dark';

  const item = cartItem?.product || {
    id: "mobixa",
    name: "Mobixa",
    subtitle: "Professional Package",
    priceLKR: 120000
  };

  const unitPrice = cartItem?.estimatedTotal || item.priceLKR || 120000;
  const totalPrice = unitPrice * quantity;

  // Format Price
  const formatPrice = (lkrAmount) => {
    return `LKR ${Number(lkrAmount).toLocaleString()}`;
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        customer: {
          name: checkoutData.name,
          email: checkoutData.email,
          phone: checkoutData.phone,
          company: 'Client Order',
          address: 'Sri Lanka'
        },
        items: [
          {
            productId: item.id || 'mobixa',
            name: item.name,
            priceLKR: unitPrice,
            priceUSD: Math.round(unitPrice * 0.0033),
            quantity
          }
        ],
        totalLKR: totalPrice,
        totalUSD: Math.round(totalPrice * 0.0033),
        currency: 'LKR',
        paymentMethod: checkoutData.paymentMethod === 'Bank Transfer' ? 'bank_transfer' : 'payhere'
      };

      const token = localStorage.getItem('raxwo_token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      await fetch('/api/orders/create', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.warn('Checkout submission notice:', err);
    }
    setCheckoutSuccess(true);
  };

  const handleProceed = () => {
    if (onProceedToCheckout) {
      onProceedToCheckout();
    } else if (onContinueToCustomer) {
      onContinueToCustomer();
    } else {
      setIsCheckoutModalOpen(true);
    }
  };

  const handleEdit = () => {
    if (onEditCustomization) {
      onEditCustomization(item);
    } else if (onBackToProducts) {
      onBackToProducts();
    }
  };

  return (
    <div className="reference-section reference-tint w-full px-5 pt-7 pb-20 text-[var(--text-main)] sm:px-8">
      <div className="reference-container">
      
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[var(--section-copy)] mb-6">
          <button
            onClick={onBackToHome}
            className="hover:text-[var(--brand-link)] cursor-pointer transition-colors"
          >
            {lang === 'si' ? 'මුල් පිටුව' : lang === 'ta' ? 'முகப்பு' : 'Home'}
          </button>
          <span>/</span>
          <span className="font-medium text-[var(--text-main)]">
            {lang === 'si' ? 'ඔබගේ ඇණවුම' : lang === 'ta' ? 'உங்கள் ஆர்டர்' : 'Your Order'}
          </span>
        </nav>

        <div className="mb-9 max-w-4xl">
          <div className="reference-label inline-flex! items-center gap-2">
            <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5 text-[var(--brand-blue)]" />
            <span>{lang === 'si' ? 'ඇණවුම් විස්තරය' : lang === 'ta' ? 'ஆர்டர் மேலோட்டம்' : 'Order Overview'}</span>
          </div>
          <h1 className="reference-title">
            {lang === 'si' ? 'ඔබගේ ' : lang === 'ta' ? 'உங்கள் ' : 'Your '}
            <span className="reference-accent inline">
              {lang === 'si' ? 'ඇණවුම' : lang === 'ta' ? 'ஆர்டர்' : 'Order'}
            </span>
          </h1>
          <p className="home-copy mt-3">
            {lang === 'si' ? 'ගෙවීම් කිරීමට පෙර ඔබගේ තේරීම් පරීක්ෂා කරන්න.' : lang === 'ta' ? 'செக்அவுட் செய்வதற்கு முன் உங்கள் தேர்வுகளை மதிப்பாய்வு செய்யவும்.' : 'Review your choices before checkout.'}
          </p>
        </div>

        {isRemoved ? (
          <div className={`${orderPanel} mx-auto max-w-xl p-8 text-center sm:p-12`}>
            <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-[var(--brand-link)]" />
            <h3 className="text-lg font-bold">
              {lang === 'si' ? 'ඔබගේ කරත්තය හිස්ව ඇත' : lang === 'ta' ? 'உங்கள் கூடை காலியாக உள்ளது' : 'Your cart is empty'}
            </h3>
            <p className="home-copy mt-2 text-sm">
              {lang === 'si' ? 'ඔබ ඇණවුම් ලැයිස්තුවෙන් භාණ්ඩය ඉවත් කර ඇත.' : lang === 'ta' ? 'நீங்கள் ஆர்டர் பட்டியலில் இருந்து தொகுப்பை நீக்கிவிட்டீர்கள்.' : 'You have removed your package from the order list.'}
            </p>
            <button
              onClick={onBackToProducts}
              className="reference-button"
            >
              {lang === 'si' ? 'නිෂ්පාදන බලන්න' : lang === 'ta' ? 'தயாரிப்புகளை ஆராய்க' : 'Explore Products'}
            </button>
          </div>
        ) : (
          /* Main 2-Column Grid: Left Item Card + Right Order Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* Left Column: Order Item Card */}
            <div className="lg:col-span-8 w-full min-w-0">
              <div className={`${orderPanel} p-5 sm:p-7`}>

                {/* Item Header row */}
                <div className={`flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b ${
                  isDark ? 'border-slate-800' : 'border-brand-border'
                }`}>
                  <div className="flex items-start gap-4">
                    {/* Product Visual Avatar / Icon */}
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 shrink-0 rounded-[10px] object-cover sm:h-14 sm:w-14"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[var(--brand-blue)]/15 sm:h-14 sm:w-14">
                        <Package className="h-6 w-6 text-[var(--brand-link)]" />
                      </div>
                    )}

                    <div>
                      <h3 className="text-lg font-bold">
                        {item.name}
                      </h3>
                      <span className="home-copy mt-0.5 block text-xs font-medium">
                        {item.subtitle || 'Professional Package'}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[var(--brand-blue)]/15 px-2.5 py-1 text-xs font-semibold text-[var(--brand-link)]">
                        <Check className="w-3.5 h-3.5" />
                        <span>{lang === 'si' ? 'ඔබගේ ව්‍යාපාරයට ගැළපෙන පරිදි සකසා ඇත' : lang === 'ta' ? 'உங்கள் வணிகத்திற்கு ஏற்றவாறு தனிப்பயனாக்கப்பட்டது' : 'Customized for your business'}</span>
                      </span>
                    </div>
                  </div>

                  {/* Price Display */}
                  <div className="text-left md:shrink-0 md:text-right">
                    <span className="text-lg font-bold text-[var(--brand-link)] sm:text-xl">
                      {formatPrice(unitPrice)}
                    </span>
                  </div>
                </div>

                {/* Bottom Row: Quantity Stepper, Edit Customization, Remove */}
                <div className="pt-6 flex flex-wrap items-center justify-between gap-4">

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-brand-muted'}`}>
                      {lang === 'si' ? 'ප්‍රමාණය' : lang === 'ta' ? 'அளவு' : 'Quantity'}
                    </span>
                    <div className={`flex items-center rounded-xl border p-1 ${
                      isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-brand-border'
                    }`}>
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-7 h-7 flex items-center justify-center text-[var(--section-copy)] hover:text-[var(--brand-link)] cursor-pointer rounded-lg transition-colors"
                        title="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className={`w-8 text-center text-xs font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-[var(--section-copy)] hover:text-[var(--brand-link)] cursor-pointer rounded-lg transition-colors"
                        title="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Edit & Remove Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleEdit}
                      className="flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-[var(--brand-blue)]/40 bg-[var(--brand-blue)]/10 px-3 py-2 text-xs font-semibold text-[var(--brand-link)] transition-colors hover:bg-[var(--brand-blue)]/20"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{lang === 'si' ? 'වෙනස්කම් සකසන්න' : lang === 'ta' ? 'தனிப்பயனாக்கத்தைத் திருத்து' : 'Edit Customization'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsRemoved(true)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-[10px] text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 cursor-pointer transition-all active:scale-95"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{lang === 'si' ? 'ඉවත් කරන්න' : lang === 'ta' ? 'நீக்கு' : 'Remove'}</span>
                    </button>
                  </div>

                </div>

              </div>
            </div>

            {/* Right Column: Order Summary Card */}
            <div className="lg:col-span-4 w-full min-w-0">
              <div className={`${orderPanel} p-5 sm:p-7`}>

                <h2 className="text-lg font-bold tracking-tight mb-6">
                  <span className={isDark ? 'text-white' : 'text-brand-ink'}>Order </span>
                  <span className="reference-accent">Summary</span>
                </h2>

                {/* Rows */}
                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className={isDark ? 'text-slate-400' : 'text-brand-muted'}>Subtotal</span>
                    <span className={`font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className={isDark ? 'text-slate-400' : 'text-brand-muted'}>Customization</span>
                    <span className="font-semibold text-[var(--brand-link)]">
                      Included
                    </span>
                  </div>

                  <div className={`pt-4 border-t flex items-center justify-between ${
                    isDark ? 'border-slate-800' : 'border-brand-border'
                  }`}>
                    <span className={`text-sm font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Total</span>
                    <span className="text-lg font-bold text-[var(--brand-link)] sm:text-xl">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className={isDark ? 'text-slate-400' : 'text-brand-muted'}>Currency</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${
                      isDark ? 'bg-slate-900 text-slate-300 border-slate-800' : 'bg-slate-100 text-slate-700 border-brand-border'
                    }`}>
                      LKR (Rs)
                    </span>
                  </div>
                </div>

                {/* Proceed to Checkout Button */}
                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={handleProceed}
                    className="reference-button mt-0! w-full justify-center gap-2"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={onBackToProducts}
                    className={`w-full text-center text-xs py-1 transition-colors cursor-pointer ${
                      isDark ? 'text-slate-400 hover:text-[var(--brand-link)]' : 'text-[var(--section-copy)] hover:text-[var(--brand-link)]'
                    }`}
                  >
                    Continue Shopping
                  </button>
                </div>

                {/* Bottom Security Banner */}
                <div className={`mt-8 pt-5 border-t flex items-center gap-3 ${
                  isDark ? 'border-slate-800' : 'border-brand-border'
                }`}>
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--brand-link)]" />
                  <div className="text-left">
                    <p className="text-xs font-bold text-[var(--text-main)]">
                      Safe and secure
                    </p>
                    <p className="home-copy text-[11px]">
                      Your information is protected.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>

      {/* Interactive Checkout Modal (Fallback) */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-md rounded-3xl border p-6 sm:p-7 text-left shadow-2xl ${
            isDark ? 'bg-[#0c101d] border-slate-700 text-white' : 'bg-white border-brand-border text-brand-ink'
          }`}>
            <button
              onClick={() => setIsCheckoutModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {checkoutSuccess ? (
              <div className="py-6 text-center flex flex-col items-center gap-3">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 animate-bounce" />
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                  Order Confirmed!
                </h3>
                <p className="text-xs text-slate-300 max-w-sm">
                  Thank you, <strong>{checkoutData.name}</strong>! Your order for <strong>{item.name}</strong> ({formatPrice(totalPrice)}) has been placed. An engineer will deliver the Git source repository link and coordinate deployment setup via WhatsApp ({checkoutData.phone}).
                </p>
                <button
                  onClick={() => {
                    setIsCheckoutModalOpen(false);
                    onBackToHome();
                  }}
                  className="mt-4 px-6 py-2.5 rounded-full bg-brand-link hover:bg-brand-primary text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <div>
                  <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                    Complete Checkout
                  </h3>
                  <p className="text-xs text-slate-400">
                    {item.name} ({formatPrice(totalPrice)})
                  </p>
                </div>

                <div>
                  <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Your Name *</label>
                  <input
                    type="text"
                    required
                    value={checkoutData.name}
                    onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border focus:outline-none focus:border-[#0094ff] ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-brand-tint border-slate-300 text-brand-ink'
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Phone Number (WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    value={checkoutData.phone}
                    onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border focus:outline-none focus:border-[#0094ff] ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-brand-tint border-slate-300 text-brand-ink'
                    }`}
                  />
                </div>

                <div>
                  <label className={`text-xs font-semibold block mb-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>Payment Method</label>
                  <select
                    value={checkoutData.paymentMethod}
                    onChange={(e) => setCheckoutData({ ...checkoutData, paymentMethod: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs border focus:outline-none focus:border-[#0094ff] ${
                      isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-brand-tint border-slate-300 text-brand-ink'
                    }`}
                  >
                    <option value="Bank Transfer">Commercial Bank / HNB Bank Transfer</option>
                    <option value="Visa / Master Card">Online Card Payment (Visa / Master)</option>
                    <option value="Pay on Delivery">Cash / Cheque on Software Handover</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-brand-link hover:bg-brand-primary shadow-lg shadow-[#0094ff]/25 cursor-pointer mt-2"
                >
                  Confirm Order &amp; Receive Source Code
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
