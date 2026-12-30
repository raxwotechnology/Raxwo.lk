import React, { useState, useEffect } from 'react';
import { X, Check, ShieldCheck, Code, Sparkles, Send, FileText } from 'lucide-react';

export default function InquiryModal({ 
  isOpen, 
  onClose, 
  product, 
  onSubmitInquiry, 
  isSubmitting, 
  currency = 'LKR', 
  currencyRates,
  lang = 'en'
}) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    requirements: ''
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSuccess(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        requirements: product ? `Interested in ${product.name} (One-Time License with Source Code)` : ''
      });
    }
  }, [isOpen, product]);

  if (!isOpen) return null;

  const isSinhala = lang === 'si';
  const copy = (english, sinhala) => isSinhala ? sinhala : english;
  const formatPrice = (lkrAmount) => {
    return `LKR ${Number(lkrAmount).toLocaleString()}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    onSubmitInquiry({
      ...formData,
      preferredErp: product?.name || 'General Inquire'
    });
    setSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-[500px] rounded-[20px] bg-white border border-brand-border/80 shadow-[0_24px_70px_rgba(7,24,55,0.24)] text-left max-h-[calc(100vh-2rem)] overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-brand-ink hover:bg-brand-tint transition-colors"
          aria-label={copy('Close quotation modal', 'මිල ගණන් කවුළුව වසන්න')}
        >
          <X className="w-5 h-5" />
        </button>

        <div className="max-h-[calc(100vh-2rem)] overflow-y-auto p-6">
        <div className="flex items-start gap-3.5 pr-10 mb-4">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-brand-soft text-brand-link flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-brand-ink">
              <span>{copy('Get a Free', 'නොමිලේ')}</span>{' '}
              <span className="text-brand-link">{copy('Quote', 'මිල ගණන්')}</span>
            </h2>
          </div>
        </div>

        {product && (
          <div className="mb-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5">
            <div className="flex items-center gap-2 mb-1.5">
              <h3 className="text-lg font-bold text-brand-ink">{product.name}</h3>
              <span className="text-[10px] font-semibold text-brand-ink bg-white/80 border border-blue-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                {product.category || product.badge || copy('ERP Solution', 'ERP විසඳුම')}
              </span>
            </div>
            <p className="text-sm leading-5 text-slate-600">{product.tagline || product.description || product.fullDescription}</p>

            <div className="flex items-center justify-between gap-3 mt-3 pt-3 border-t border-blue-100">
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-[0.12em] block">{copy('One-Time Price', 'එක් වරක් ගෙවන මිල')}</span>
                <span className="text-lg font-black text-brand-ink">{formatPrice(product.priceLKR || 75000)}</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-1 rounded-lg border border-emerald-100">
                <Check className="w-3.5 h-3.5" />
                {copy('100% Source Code Included', '100% Source Code ඇතුළත්')}
              </span>
            </div>
          </div>
        )}

        {!product && (
          <div className="mb-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-3.5">
            <h3 className="text-xl font-bold text-brand-ink">{copy('Get Started with Raxwo ERP', 'Raxwo ERP සමඟ ආරම්භ කරන්න')}</h3>
            <p className="text-sm leading-5 text-slate-600 mt-1">{copy('Connect with our ERP architect for instant onboarding & live preview', 'ක්ෂණික ආරම්භයක් සහ සජීවී පෙරදසුනක් සඳහා අපගේ ERP විශේෂඥයා සම්බන්ධ කරගන්න.')}</p>
          </div>
        )}

        {success ? (
          <div className="py-8 flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Check className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-brand-ink">{copy('Inquiry Sent Successfully!', 'ඔබගේ ඉල්ලීම සාර්ථකව යවන ලදී!')}</h4>
            <p className="text-sm leading-6 text-slate-500 max-w-sm">
              {copy('We received your request. An engineer will WhatsApp or call you within 15 minutes to demo this ERP system.', 'ඔබගේ ඉල්ලීම අපට ලැබුණි. මෙම ERP පද්ධතිය පෙන්වීමට ඉංජිනේරුවෙකු විනාඩි 15ක් ඇතුළත WhatsApp හෝ දුරකථනයෙන් සම්බන්ධ වනු ඇත.')}
            </p>
            <button
              onClick={onClose}
              className="public-dark-action mt-4 px-6 py-2 rounded-full text-xs font-semibold bg-brand-ink hover:bg-brand-link text-white transition-colors"
            >
              {copy('Close Window', 'කවුළුව වසන්න')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-semibold tracking-wide uppercase text-brand-ink block mb-1.5">
                {copy('Full Name / Business Name *', 'සම්පූර්ණ නම / ව්‍යාපාර නම *')}
              </label>
              <input
                type="text"
                required
                placeholder={copy('e.g. Nimal Jayasuriya', 'උදා: නිමල් ජයසූරිය')}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-brand-border bg-brand-tint px-4 py-2.5 text-sm font-medium text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-brand-link focus:ring-2 focus:ring-brand-link"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold tracking-wide uppercase text-brand-ink block mb-1.5">
                  {copy('Phone (WhatsApp) *', 'දුරකථන (WhatsApp) *')}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="077 123 4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-xl border border-brand-border bg-brand-tint px-4 py-2.5 text-sm font-medium text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-brand-link focus:ring-2 focus:ring-brand-link"
                />
              </div>

              <div>
                <label className="text-xs font-semibold tracking-wide uppercase text-brand-ink block mb-1.5">
                  {copy('Email (Optional)', 'ඊමේල් (විකල්ප)')}
                </label>
                <input
                  type="email"
                  placeholder="nimal@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-xl border border-brand-border bg-brand-tint px-4 py-2.5 text-sm font-medium text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-brand-link focus:ring-2 focus:ring-brand-link"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold tracking-wide uppercase text-brand-ink block mb-1.5">
                {copy('Custom Requirements or Note', 'අමතර අවශ්‍යතා හෝ සටහන')}
              </label>
              <textarea
                rows={3}
                placeholder={copy('Number of POS counters, branches, barcode printer model, etc.', 'POS කවුන්ටර්, ශාඛා, barcode printer model ආදිය')}
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                className="w-full h-[68px] min-h-[68px] resize-y rounded-xl border border-brand-border bg-brand-tint px-4 py-2.5 text-sm font-medium text-brand-ink placeholder:text-slate-400 focus:outline-none focus:border-brand-link focus:ring-2 focus:ring-brand-link"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="public-dark-action w-full py-3.5 rounded-xl font-semibold text-sm text-white bg-brand-primary hover:bg-brand-link transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 mt-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Connecting..." : "Request Live Demo & Quotation"}</span>
            </button>
          </form>
        )}

        </div>
      </div>
    </div>
  );
}
