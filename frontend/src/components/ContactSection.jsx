import React from 'react';
import { CheckCircle, Globe2, Mail, MapPin, Phone, Send } from 'lucide-react';

const contacts = [
  { icon: MapPin, label: ['Company', 'සමාගම', 'நிறுவனம்'], value: 'Raxwo Pvt Ltd' },
  { icon: Phone, label: ['Phone', 'දුරකථන', 'தொலைபேசி'], links: [
    { value: '0743573333', href: 'tel:+94743573333' },
    { value: '0783573333', href: 'tel:+94783573333' },
  ] },
  { icon: Mail, label: ['Email', 'විද්‍යුත් තැපෑල', 'மின்னஞ்சல்'], links: [
    { value: 'contact@raxwo.net', href: 'mailto:contact@raxwo.net' },
    { value: 'raxwotechnology@gmail.com', href: 'mailto:raxwotechnology@gmail.com' },
  ] },
  { icon: Globe2, label: ['Global Website', 'ගෝලීය වෙබ් අඩවිය', 'Global Website'], links: [
    { value: 'raxwo.net', href: 'https://raxwo.net', target: '_blank', rel: 'noopener noreferrer' },
    { value: 'manage.raxwo.net', href: 'https://manage.raxwo.net', target: '_blank', rel: 'noopener noreferrer' },
  ] },
];

export default function ContactSection({
  onSubmitInquiry, isSubmitting, contactSuccess, inquiryResult, theme = 'dark', lang = 'en'
}) {
  const isDark = theme === 'dark';
  const translate = (en, si, ta) => lang === 'si' ? si : lang === 'ta' ? ta : en;
  const surface = isDark ? 'bg-[var(--brand-panel)] border-slate-700' : 'bg-white border-brand-border';
  const muted = isDark ? 'text-slate-300' : 'text-brand-muted';
  const field = `mt-1.5 w-full rounded-xl border px-4 py-2.5 text-sm font-medium normal-case tracking-normal focus:outline-none focus:ring-2 focus:ring-brand-link ${
    isDark ? 'border-slate-600 bg-[var(--brand-purple)] text-white placeholder:text-slate-400'
      : 'border-brand-border bg-brand-tint text-brand-ink placeholder:text-slate-400'
  }`;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    const data = new FormData(event.currentTarget);
    onSubmitInquiry(Object.fromEntries(data));
  };

  return (
    <section id="contact" className={`px-5 py-12 sm:px-10 lg:px-12 ${
      isDark ? 'bg-[var(--brand-purple)] text-slate-100' : 'bg-[#f5f7f9] text-brand-ink'
    }`}>
      <div className="mx-auto grid max-w-[1320px] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)] lg:items-stretch lg:gap-10">
        <div>
          <h2 className="reference-title text-[var(--text-main)]">
            {translate("Let's", 'අපි', 'நாம்')}{' '}
            <span className="reference-accent inline">{translate('Talk', 'කතා කරමු', 'பேசலாம்')}</span>
          </h2>
          <p className="site-description home-copy mt-3 mb-6 text-[var(--text-muted)]">
            {translate('Fill out the form and our team will respond within one business day.', 'Form එක පුරවන්න. අපේ Team එක වැඩ කරන දිනයක් ඇතුළත පිළිතුරු දෙනවා.', 'படிவத்தை நிரப்புங்கள். எங்கள் குழு ஒரு வேலை நாளுக்குள் பதிலளிக்கும்.')}
          </p>
          <div className="space-y-5">
            {contacts.map(({ icon: Icon, label, value, links, href, target, rel }) => (
              <div key={label[0]} className={`flex items-center gap-4 rounded-2xl border p-4 shadow-sm ${surface}`}>
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${isDark ? 'bg-blue-500/15 text-blue-300' : 'bg-brand-soft text-brand-link'}`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className={`text-xs font-medium tracking-wide uppercase ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>{translate(...label)}</p>
                  {links ? links.map((link) => <a key={link.href} href={link.href} target={link.target} rel={link.rel} className="block break-words text-sm font-semibold hover:underline">{link.value}</a>)
                    : href ? <a href={href} target={target} rel={rel} className="break-words text-sm font-semibold hover:underline">{value}</a>
                    : <p className="text-sm font-semibold">{value}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`min-w-0 rounded-3xl border p-6 shadow-xl sm:p-8 lg:flex lg:flex-col ${surface}`}>
          <h3 className="reference-title text-[var(--text-main)]">
            {translate('Send Us a', 'අපට', 'எங்களுக்கு ஒரு')}{' '}
            <span className="reference-accent inline">{translate('Message', 'පණිවිඩයක්', 'செய்தி')}</span>
            {translate('', ' එවන්න', ' அனுப்பவும்')}
          </h3>
          <p className="site-description home-copy mt-3 mb-6 text-[var(--text-muted)]">
            {translate('Fill out the form and our engineering team will respond within 24 hours.', 'Form එක පුරවන්න. අපේ Engineering Team එක පැය 24ක් ඇතුළත පිළිතුරු දෙනවා.', 'படிவத்தை நிரப்புங்கள். எங்கள் பொறியியல் குழு 24 மணி நேரத்திற்குள் பதிலளிக்கும்.')}
          </p>
          {contactSuccess ? (
            <div role="status" className="space-y-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5">
              <CheckCircle className="text-emerald-500" aria-hidden="true" />
              <p className="font-semibold">{translate('Message received', 'පණිවිඩය ලැබුණි', 'செய்தி பெறப்பட்டது')}</p>
              {inquiryResult?.inquiryId && <p className={`text-sm ${muted}`}>{inquiryResult.inquiryId}</p>}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2 lg:flex-1 lg:content-between">
              <label className="text-xs font-semibold tracking-wide uppercase">
                {translate('Full Name', 'සම්පූර්ණ නම', 'முழுப் பெயர்')} *
                <input className={field} name="name" autoComplete="name" placeholder="e.g. John Silva" required />
              </label>
              <label className="text-xs font-semibold tracking-wide uppercase">
                {translate('Email Address', 'Email ලිපිනය', 'மின்னஞ்சல் முகவரி')} *
                <input className={field} name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
              </label>
              <label className="text-xs font-semibold tracking-wide uppercase">
                {translate('Phone Number', 'දුරකථන අංකය', 'தொலைபேசி எண்')}
                <input className={field} name="phone" type="tel" autoComplete="tel" placeholder="+94 77 123 4567" />
              </label>
              <label className="min-w-0 text-xs font-semibold tracking-wide uppercase">
                {translate('Subject / Interest', 'විෂය / උනන්දුව', 'பொருள் / ஆர்வம்')}
                <select className={field} name="businessType" defaultValue="Fitness & Gym">
                  <option value="Retail & POS">
                    {lang === 'si' ? 'සිල්ලර වෙළඳාම සහ POS' : lang === 'ta' ? 'சில்லறை & POS' : 'Retail Store & POS (LankaPOS)'}
                  </option>
                  <option value="Mobile Shop & Repair">
                    {lang === 'si' ? 'ජංගම දුරකථන සහ අලුත්වැඩියා' : lang === 'ta' ? 'மொபைல் விற்பனை மற்றும் பழுது' : 'Mobile Shop & Repair (Mobixa)'}
                  </option>
                  <option value="Wholesale & Van Sale">
                    {lang === 'si' ? 'තොග සහ වෑන් රථ අලෙවිය' : lang === 'ta' ? 'மொத்த விற்பனை மற்றும் விநியோகம்' : 'Wholesale & Van Distribution (Exxplan)'}
                  </option>
                  <option value="Restaurant & Cafe">
                    {lang === 'si' ? 'ආපනශාලා සහ කැෆේ' : lang === 'ta' ? 'உணவகம் மற்றும் கஃபே' : 'Restaurant & Cafe POS (DineFlow)'}
                  </option>
                  <option value="Pharmacy & Healthcare">
                    {lang === 'si' ? 'ඖෂධසල් සහ සායන' : lang === 'ta' ? 'மருந்தகம் மற்றும் சுகாதாரப் பராமரிப்பு' : 'Pharmacy & Clinic (PharmaCare)'}
                  </option>
                  <option value="Garment & Apparel">
                    {lang === 'si' ? 'ඇඟලුම් සහ රෙදිපිළි' : lang === 'ta' ? 'ஆடை மற்றும் ஆடை வடிவமைப்பு' : 'Garment & Apparel (StitchERP)'}
                  </option>
                  <option value="Automotive & Spare Parts">
                    {lang === 'si' ? 'මෝටර් රථ සහ අමතර කොටස්' : lang === 'ta' ? 'வாகன மற்றும் உதிரி பாகங்கள்' : 'Auto Spares & Garage (GearMaster)'}
                  </option>
                  <option value="Hotel & Resort">
                    {lang === 'si' ? 'හෝටල් සහ නිවාඩු නිකේතන' : lang === 'ta' ? 'ஹோட்டல் & ரிசார்ட்' : 'Hotel & Resort PMS (VillaStay)'}
                  </option>
                  <option value="Hardware & Paint">
                    {lang === 'si' ? 'දෘඩාංග සහ තීන්ත' : lang === 'ta' ? 'வன்பொருள் மற்றும் வர்ணம்' : 'Hardware & Construction (BuildTrack)'}
                  </option>
                  <option value="Fitness & Gym">
                    {lang === 'si' ? 'ශාරීරික සුවතා සහ ජිම්' : lang === 'ta' ? 'உடற்தகுதி மற்றும் உடற்பயிற்சிக்கூடம்' : 'Gym Management ERP Software'}
                  </option>
                  <option value="Other Custom ERP">
                    {lang === 'si' ? 'වෙනත් විශේෂිත ERP පද්ධති' : lang === 'ta' ? 'பிற தனிப்பயன் ERP' : 'Custom Tailored ERP Architecture'}
                  </option>
                </select>
              </label>
              <label className="text-xs font-semibold tracking-wide uppercase sm:col-span-2">
                {translate('Project Requirements / Message', 'ව්‍යාපෘති අවශ්‍යතා / පණිවිඩය', 'திட்டத் தேவைகள் / செய்தி')} *
                <textarea className={field} name="requirements" rows={4} placeholder={translate('Tell us about your project requirements, goals, or timeline…', 'ඔබගේ ව්‍යාපෘති අවශ්‍යතා, ඉලක්ක හෝ කාලසීමාව ගැන අපට කියන්න…', 'உங்கள் திட்டத் தேவைகள், இலக்குகள் அல்லது காலக்கெடுவைப் பற்றிச் சொல்லுங்கள்…')} required />
              </label>
              <button type="submit" disabled={isSubmitting} className="public-dark-action mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-3 font-bold text-white shadow-lg hover:bg-brand-primary disabled:opacity-60 sm:col-span-2">
                {isSubmitting ? translate('Sending…', 'යවමින්…', 'அனுப்புகிறது…') : translate('Send Message', 'Message එක යවන්න', 'செய்தி அனுப்பவும்')}
                <Send size={17} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
