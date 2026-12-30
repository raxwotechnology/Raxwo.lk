import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Clock, 
  CheckCircle2, 
  Send, 
  ArrowRight,
  ShieldCheck,
  Building2,
  ExternalLink,
  ChevronDown,
  Star,
  Navigation,
  Globe2,
  Zap,
  Users,
  Layers,
  Headphones
} from 'lucide-react';
import OurProducts from '../components/OurProducts';
import ClientLogos from '../components/ClientLogos';
import './PageHero.css';
import './ContactUsPage.css';
import '../HeroTypography.css';
import HeroBadge from '../components/HeroBadge';

export default function ContactUsPage({
  theme = 'dark',
  lang = 'en',
  onSubmitInquiry,
  isSubmitting = false
}) {
  const isDark = theme === 'dark';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    product: 'mobixa',
    message: ''
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const productList = [
    { id: 'mobixa', name: 'Mobixa — Mobile Shop & Phone Repair ERP' },
    { id: 'dineflow', name: 'DineFlow — Multi-Branch Restaurant & Cafe POS' },
    { id: 'lankapos', name: 'LankaPOS — Supermarket & Retail Point of Sale' },
    { id: 'exxplan', name: 'Exxplan — Wholesale & FMCG Distribution ERP' },
    { id: 'pharmacare', name: 'PharmaCare — Pharmacy & Clinic Inventory Suite' },
    { id: 'custom', name: 'Custom Software Development & Web/Mobile Apps' },
    { id: 'general', name: 'General Business Consultation' }
  ];

  const faqs = [
    {
      q: lang === 'si' 
        ? 'දැනට පවතින පද්ධතියක් ස්ථාපනය කිරීමට කොපමණ කාලයක් ගතවේද?'
        : lang === 'ta'
        ? 'ஏற்கனவே உள்ள அமைப்பை நிறுவ எவ்வளவு நேரம் ஆகும்?'
        : 'How long does it take to install an existing system?',
      a: lang === 'si' 
        ? 'දැනට පවතින පද්ධති පැය 24ක කාලයක් තුළ ස්ථාපනය කර සකසා දිය හැකිය.'
        : lang === 'ta'
        ? 'ஏற்கனவே உள்ள மென்பொருள் அமைப்புகளை 24 மணி நேரத்திற்குள் நிறுவி கட்டமைக்க முடியும்.'
        : 'Existing software systems can be installed and configured within 24 hours.'
    },
    {
      q: lang === 'si'
        ? 'නව පද්ධතියක් නිර්මාණය කිරීමට කොපමණ කාලයක් ගතවේද?'
        : lang === 'ta'
        ? 'புதிய அமைப்பை உருவாக்க எவ்வளவு நேரம் ஆகும்?'
        : 'How long does it take to develop a new system?',
      a: lang === 'si'
        ? 'නව පද්ධති නිර්මාණය කිරීම සඳහා දින 3ත් 5ත් අතර කාලයක් ගතවේ.'
        : lang === 'ta'
        ? 'புதிய மென்பொருள் அமைப்புகளை 3 முதல் 5 நாட்களுக்குள் உருவாக்க முடியும்.'
        : 'New software systems can be developed within 3 to 5 days.'
    },
    {
      q: lang === 'si' 
        ? 'දැනට අප සතුව ඇති EPSON හෝ වෙනත් බිල්පත් ප්‍රින්ටර් මේ සඳහා භාවිත කළ හැකිද?' 
        : lang === 'ta'
        ? 'எங்களிடம் உள்ள POS வன்பொருள், பிரிண்டர்கள் மற்றும் ஸ்கேனர்களைப் பயன்படுத்த முடியுமா?'
        : 'Can we use our existing POS hardware, thermal printers & scanners?',
      a: lang === 'si' 
        ? 'ඔව්, නිසැකවම! Raxwo පද්ධති EPSON, Xprinter, Rongta, Bixolon සහ ඕනෑම USB/Ethernet/Bluetooth තාප මුද්‍රණ යන්ත්‍ර සහ සියලුම බාර්කෝඩ් ස්කෑනර් සමඟ 100% ක් අනුකූලව ක්‍රියා කරයි.' 
        : lang === 'ta'
        ? 'ஆம், 100%! Raxwo மென்பொருள் அனைத்து முன்னணி ESC/POS தெர்மல் ரசீது அச்சுப்பொறிகள் (EPSON, Xprinter, Rongta), பணப் பெட்டிகள் மற்றும் பார்கோடு ஸ்கேனர்களுடன் பொருந்தக்கூடியது.'
        : 'Yes, 100%! Raxwo software is plug-and-play compatible with all major ESC/POS thermal receipt printers (EPSON, Xprinter, Rongta, Bixolon), cash drawers, digital scales, and 1D/2D barcode scanners.'
    },
    {
      q: lang === 'si' 
        ? 'පැරණි Excel හෝ වෙනත් මෘදුකාංගවල ඇති භාණ්ඩ (Stock) මාරු කරගත හැකිද?' 
        : lang === 'ta'
        ? 'எங்கள் பழைய Excel அல்லது பிற அமைப்பிலிருந்து சரக்குகளை இறக்குமதி செய்ய முடியுமா?'
        : 'Can we import our existing inventory and stock lists from Excel?',
      a: lang === 'si' 
        ? 'ඔව්, ඔබගේ දැනට පවතින සියලුම අයිතම නාම, මිල ගණන් සහ බාර්කෝඩ් Excel ගොනුවක් මගින් අපගේ ඉංජිනේරුවන් නොමිලේම පද්ධතියට ඇතුළත් කර දෙනු ලැබේ.' 
        : lang === 'ta'
        ? 'ஆம்! எங்கள் பொறியியல் குழு உங்கள் முழு தயாரிப்பு சரக்குகள், பார்கோடுகள் மற்றும் விலைகளை Excel-லிருந்து கூடுதல் கட்டணமின்றி இறக்குமதி செய்யும்.'
        : 'Yes! Our engineering team will format and import your complete product inventory, barcodes, cost prices, and current stock counts from Excel at zero extra cost.'
    },
    {
      q: lang === 'si' 
        ? 'මාසික ගාස්තු හෝ සැඟවුණු වියදම් තිබේද?' 
        : lang === 'ta'
        ? 'மாதாந்திர சந்தா கட்டணங்கள் அல்லது மறைக்கப்பட்ட கட்டணங்கள் ஏதேனும் உள்ளதா?'
        : 'Are there any monthly fees or hidden charges?',
      a: lang === 'si' 
        ? 'නැත. මාසික දායකත්ව ගාස්තු අය නොකෙරේ. සම්පූර්ණ මුදල මාස 3ක් තුළ වාරික වශයෙන් ගෙවීමට හෝ එකවර ගෙවා අවසන් කිරීමට පහසුකම් ඇත. සම්පූර්ණ මෘදුකාංගය, ජීවිත කාලීන බලපත්‍රය සහ Source Code ඔබට හිමිවේ.'
        : lang === 'ta'
        ? 'இல்லை. மாதாந்திர சந்தா கட்டணம் இல்லை. முழுத் தொகையை மூன்று மாதங்களுக்குள் தவணைகளாகவோ ஒரே முறையிலோ செலுத்தலாம். முழு மென்பொருள், வாழ்நாள் உரிமம் மற்றும் மூலக் குறியீடு உங்களுக்குக் கிடைக்கும்.'
        : 'No. There are no monthly subscription fees. Customers have the flexibility to pay the total amount in installments within three months or complete the payment in a single transaction. You receive the complete software, lifetime license and source code.'
    },
    {
      q: lang === 'si' 
        ? 'කාර්ය මණ්ඩලයට සිංහල භාෂාවෙන් භාවිත කළ හැකිද සහ පුහුණුව ලබාදෙනවාද?' 
        : lang === 'ta'
        ? 'மென்பொருள் தமிழ்/சிங்கள மொழிகளில் கிடைக்குமா மற்றும் பயிற்சி அளிக்கப்படுமா?'
        : 'Is the software available in Sinhala/Tamil and is training included?',
      a: lang === 'si' 
        ? 'ඔව්, පද්ධතිය සම්පූර්ණයෙන්ම සිංහල, ඉංග්‍රීසි හෝ දෙමළ භාෂාවෙන් ක්‍රියාත්මක කළ හැක. ඔබගේ කාර්ය මණ්ඩලයට සම්පූර්ණ පුහුණුවක් නොමිලේ ලබාදෙනු ලැබේ.' 
        : lang === 'ta'
        ? 'ஆம், Raxwo தமிழ், சிங்களம் மற்றும் ஆங்கில பயனர் இடைமுகங்களை ஆதரிக்கிறது. காசாளர்கள் மற்றும் மேலாளர்களுக்கான முழு பயிற்சி இலவசமாக சேர்க்கப்பட்டுள்ளது.'
        : 'Yes, Raxwo supports Sinhala, Tamil, and English user interfaces, as well as Sinhala receipt printing. Full training for cashiers and managers is included free.'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const ref = `RX-INQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(ref);

    const submissionData = {
      ...formData,
      referenceId: ref,
      submittedAt: new Date().toISOString()
    };

    if (onSubmitInquiry) {
      onSubmitInquiry(submissionData);
    }

    setIsSuccess(true);
  };

  return (
    <div className={`contact-page w-full pt-10 pb-28 transition-colors ${isDark ? 'contact-theme-dark text-white' : 'text-brand-ink'}`}>
      
      {/* 1. HERO HEADER (Spacious & Clean) */}
      <section className="contact-hero page-hero-dark w-full px-4 sm:px-8 lg:px-16 xl:px-20 mb-16 sm:mb-20">
        <div className={`contact-hero-inner max-w-4xl mx-auto text-center ${isDark ? 'page-hero-dark' : ''}`}>
          
          <HeroBadge icon={Phone}>{lang === 'si' ? 'සම්බන්ධ වන්න' : lang === 'ta' ? 'எங்களைத் தொடர்பு கொள்ள' : 'Get in Touch'}</HeroBadge>

          <h1 className="contact-hero-title hero-typography-title mb-4">
            {lang === 'si' ? 'ඔබගේ ව්‍යාපාරික අවශ්‍යතා සාකච්ඡා කරන්න' : lang === 'ta' ? 'உங்கள் வணிகத் தேவைகளைப் பற்றி விவாதிக்கவும்' : 'Discuss Your Business Requirements'}
            <span className="contact-hero-accent hero-typography-accent block mt-1.5">
              {lang === 'si' ? 'අප සමඟ' : lang === 'ta' ? 'Raxwo பொறியாளர்களுடன்' : 'with Raxwo Engineers'}
            </span>
          </h1>

          <p className="contact-hero-copy page-hero-copy hero-typography-copy max-w-2xl mx-auto">
            {lang === 'si' 
              ? 'ඔබගේ ව්‍යාපෘතිය, ව්‍යාපාරික අවශ්‍යතා, ඉලක්ක සහ අභියෝග අපට කියන්න. අපගේ කණ්ඩායම ඔබගේ අවශ්‍යතා හඳුනාගෙන ඔබගේ ව්‍යාපාරයට වඩාත් සුදුසු තාක්ෂණය සහ ඩිජිටල් විසඳුම නිර්දේශ කරනු ඇත.'
              : lang === 'ta'
              ? 'உங்கள் திட்டம், வணிகத் தேவைகள், இலக்குகள் மற்றும் சவால்கள் பற்றி எங்களிடம் கூறுங்கள். எங்கள் குழு உங்கள் தேவைகளைப் புரிந்து கொண்டு உங்கள் வணிகத்திற்கான சரியான தொழில்நுட்ப தீர்வை பரிந்துரைக்கும்.'
              : 'Tell us about your project, business requirements, goals, and challenges. Our team will understand your needs and recommend the right technology and digital solution for your business.'}
          </p>

        </div>
      </section>

      <section className="contact-methods-section">
        <div className="contact-methods-grid mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          <article className="contact-method-card">
            <span className="contact-method-icon contact-icon-rose"><Mail aria-hidden="true" /></span>
            <h3>{lang === 'si' ? 'ඊමේල්' : lang === 'ta' ? 'மின்னஞ்சல்' : 'Email'}</h3>
            <p>
              {lang === 'si' ? 'නිල පද්ධති විස්තර, මිල ගණන් සහ නිල යෝජනා සඳහා.' : lang === 'ta' ? 'முறைசார்ந்த விவரக்குறிப்புகள் மற்றும் மேற்கோள்களுக்கு.' : 'For formal system specifications, quotations, and official proposals.'}
            </p>
            <div className="contact-method-detail">
              <a href="mailto:contact@raxwo.net">contact@raxwo.net</a>
              <a href="mailto:raxwotechnology@gmail.com">raxwotechnology@gmail.com</a>
            </div>
          </article>

          <article className="contact-method-card">
            <span className="contact-method-icon contact-icon-blue"><Headphones aria-hidden="true" /></span>
            <h3>{lang === 'si' ? 'දුරකථන' : lang === 'ta' ? 'தொலைபேசி' : 'Phone'}</h3>
            <p>
              {lang === 'si' ? 'ජ්‍යෙෂ්ඨ මෘදුකාංග ඉංජිනේරුවන් සහ උපදේශකයින් සමඟ සෘජුවම කතා කරන්න.' : lang === 'ta' ? 'பொறியாளர்கள் மற்றும் ஆலோசகர்களுடன் நேரடியாக பேசுங்கள்.' : 'Speak directly with senior software architects and sales consultants.'}
            </p>
            <div className="contact-method-detail">
              <a href="tel:+94743573333">+94 74 357 3333</a>
              <a href="tel:+94783573333">+94 78 357 3333</a>
              <a
                href="https://wa.me/94743573333?text=Hi%20Raxwo%20Team%2C%20I%20would%20like%20to%20discuss%20my%20business%20software%20requirements."
                target="_blank"
                rel="noreferrer"
              >
                {lang === 'si' ? 'WhatsApp සංවාදය' : lang === 'ta' ? 'WhatsApp அரட்டை' : 'Chat on WhatsApp'}
              </a>
            </div>
          </article>

          <article className="contact-method-card">
            <span className="contact-method-icon contact-icon-green"><Navigation aria-hidden="true" /></span>
            <h3>{lang === 'si' ? 'ප්‍රධාන කාර්යාලය' : lang === 'ta' ? 'தலைமை அலுவலகம்' : 'Head Office'}</h3>
            <p>
              {lang === 'si' ? 'දෘඩාංග පරීක්ෂා කිරීම සහ සජීවී ආදර්ශන සඳහා අප කාර්යාලයට පැමිණෙන්න.' : lang === 'ta' ? 'வன்பொருள் சோதனை மற்றும் நேரடி காட்சிகளுக்கு அலுவலகத்திற்கு வருகை தரவும்.' : 'Visit our tech desk for hardware testing and live counter simulations.'}
            </p>
            <div className="contact-method-detail">
              <a
                href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc"
                target="_blank"
                rel="noopener noreferrer"
              >
                {lang === 'si' ? '71/1/4 වතුරගම පාර, ගම්පහ' : lang === 'ta' ? '71/1/4 வதுருகம வீதி, கம்பஹா' : '71/1/4 Wathurugama Rd, Gampaha'}
              </a>
            </div>
          </article>
          <article className="contact-method-card">
            <span className="contact-method-icon contact-icon-teal"><Globe2 aria-hidden="true" /></span>
            <h3>{lang === 'si' ? 'ගෝලීය වෙබ් අඩවිය' : lang === 'ta' ? 'உலகளாவிய வலைத்தளம்' : 'Global Website'}</h3>
            <p>
              {lang === 'si' ? 'අපගේ ගෝලීය ඩිජිටල් විසඳුම් සහ සේවාවන් ගවේෂණය කරන්න.' : lang === 'ta' ? 'எங்கள் உலகளாவிய டிஜிட்டல் தீர்வுகள் மற்றும் சேவைகளை ஆராயுங்கள்.' : 'Explore our global digital solutions and services.'}
            </p>
            <div className="contact-method-detail">
              <a href="https://raxwo.net" target="_blank" rel="noopener noreferrer">raxwo.net</a>
              <a href="https://manage.raxwo.net" target="_blank" rel="noopener noreferrer">manage.raxwo.net</a>
            </div>
          </article>
        </div>
      </section>

      {/* 3. MAIN FORM & LOCATION SECTION (Comfortable 2-Column Grid) */}
      <section className="contact-main-section w-full px-4 sm:px-8 lg:px-16 xl:px-20 mb-20">
        <div className="contact-main-grid max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          
          {/* LEFT: Clean, Friendly Contact Form (7 Cols) */}
          <div className="contact-main-column lg:col-span-7 w-full">
            <div className="contact-form-card">
              
              <div className="mb-8">
                <h2 className="reference-title">
                  {lang === 'si' ? <>අපට <span className="reference-accent inline">පණිවිඩයක් එවන්න</span></> : lang === 'ta' ? 'எங்களுக்கு ஒரு செய்தி அனுப்பவும்' : <>Send Us <span className="reference-accent inline">a Message</span></>}
                </h2>
                <p className="contact-form-intro">
                  {lang === 'si' 
                    ? 'ගැටලුවක් ඇත්නම් හෝ මිල ගණන් අවශ්‍ය නම් පහත පෝරමය පුරවන්න. ඉංජිනේරුවෙකු කඩිනමින් ඔබව සම්බන්ධ කර ගනු ඇත.'
                    : lang === 'ta'
                    ? 'கேள்வி உள்ளதா அல்லது மேற்கோள் தேவையா? படிவத்தை நிரப்பவும், பொறியாளர் உடனடியாக உங்களைத் தொடர்புகொள்வார்.'
                    : 'Have a question or need a quote? Fill out the form below and an engineer will get back to you promptly.'}
                </p>
              </div>

              {isSuccess ? (
                <div className="py-12 px-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center flex flex-col items-center gap-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                    {lang === 'si' ? 'පණිවිඩය සාර්ථකව ලැබිණි!' : lang === 'ta' ? 'செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!' : 'Message Sent Successfully!'}
                  </h3>
                  <p className={`text-sm max-w-md ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {lang === 'si' ? (
                      <>ස්තූතියි, <strong>{formData.name}</strong>. ඔබගේ විමසීම අප වෙත ලැබිණි (අංකය: <span className="font-mono text-emerald-400 font-bold">{referenceId}</span>). අපගේ ඉංජිනේරු කණ්ඩායම එය පරීක්ෂා කර කඩිනමින් ඔබව අමතනු ඇත.</>
                    ) : lang === 'ta' ? (
                      <>நன்றி, <strong>{formData.name}</strong>. உங்கள் விசாரணை பெறப்பட்டது (குறிப்பு எண்: <span className="font-mono text-emerald-400 font-bold">{referenceId}</span>). எங்கள் பொறியியல் குழு விரைவில் உங்களைத் தொடர்பு கொள்ளும்.</>
                    ) : (
                      <>Thank you, <strong>{formData.name}</strong>. We have received your inquiry (Ref: <span className="font-mono text-emerald-400 font-bold">{referenceId}</span>). Our engineering team will review it and reach out shortly.</>
                    )}
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
                    <a
                      href={`https://wa.me/94743573333?text=Hi%20Raxwo%2C%20I%20just%20sent%20an%20inquiry%20reference%20${referenceId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-3 rounded-xl text-xs font-bold bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center gap-2 transition-all cursor-pointer shadow-md"
                    >
                      <span>{lang === 'si' ? 'WhatsApp මගින් කඩිනම් කරන්න' : lang === 'ta' ? 'WhatsApp இல் விரைவுபடுத்துங்கள்' : 'Speed Up on WhatsApp'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setFormData({ name: '', email: '', phone: '', product: 'mobixa', message: '' });
                      }}
                      className={`px-5 py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isDark ? 'public-dark-action bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700' : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {lang === 'si' ? 'තවත් පණිවිඩයක් එවන්න' : lang === 'ta' ? 'மற்றொரு செய்தி அனுப்பவும்' : 'Send Another Message'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name">
                        {lang === 'si' ? 'ඔබගේ සම්පූර්ණ නම *' : lang === 'ta' ? 'உங்கள் முழுப் பெயர் *' : 'Your Full Name *'}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder={lang === 'si' ? 'උදා: නිමල් පෙරේරා' : lang === 'ta' ? 'எ.கா: நிமல் பெரேரா' : 'e.g. Nimal Perera'}
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone">
                        {lang === 'si' ? 'දුරකථන / WhatsApp අංකය *' : lang === 'ta' ? 'தொலைபேசி / WhatsApp *' : 'Phone / WhatsApp *'}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="e.g. 077 123 4567"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & Solution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email">
                        {lang === 'si' ? 'විද්‍යුත් තැපැල් ලිපිනය (විකල්ප)' : lang === 'ta' ? 'மின்னஞ்சல் முகவரி (விருப்பத்தேர்வு)' : 'Email Address (Optional)'}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="e.g. nimal@example.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-product">
                        {lang === 'si' ? 'අවශ්‍ය පද්ධතිය / මෘදුකාංගය' : lang === 'ta' ? 'தேவையான தீர்வு' : 'Solution of Interest'}
                      </label>
                      <select
                        id="contact-product"
                        value={formData.product}
                        onChange={e => setFormData({ ...formData, product: e.target.value })}
                      >
                        {productList.map(p => (
                          <option key={p.id} value={p.id} className={isDark ? 'bg-slate-900 text-white' : 'bg-white text-brand-ink'}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Message */}
                  <div>
                    <label htmlFor="contact-message">
                      {lang === 'si' ? 'ඔබගේ පණිවිඩය හෝ අවශ්‍යතා' : lang === 'ta' ? 'உங்கள் செய்தி அல்லது தேவைகள்' : 'Your Message or Requirements'}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder={lang === 'si' ? 'ඔබගේ ව්‍යාපෘතිය, දැනට පවතින ක්‍රමය හෝ විශේෂ අවශ්‍යතා මෙහි සඳහන් කරන්න...' : lang === 'ta' ? 'உங்கள் திட்டம், கவுண்டர்கள் அல்லது குறிப்பிட்ட தேவைகள் பற்றி விவரிக்கவும்...' : 'Tell us about your project, current setup, counters, or specific requirements...'}
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="contact-action contact-action-primary contact-submit"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? (lang === 'si' ? 'පණිවිඩය යවමින් පවතී...' : lang === 'ta' ? 'செய்தி அனுப்பப்படுகிறது...' : 'Sending Message...') : (lang === 'si' ? 'පණිවිඩය යවන්න' : lang === 'ta' ? 'செய்தி அனுப்பவும்' : 'Send Message')}</span>
                  </button>

                  <p className="text-center text-xs text-slate-400 pt-1">
                    {lang === 'si' ? '🔒 ශ්‍රී ලංකාවේ ඉංජිනේරු කණ්ඩායමෙන් සෘජු ප්‍රතිචාර. කිසිදු අනවශ්‍ය කරදරකාරී ඇමතුම් නොලැබේ.' : lang === 'ta' ? '🔒 கொழும்பு பொறியியல் குழுவிடமிருந்து நேரடி பதில். ஸ்பேம் எதுவும் இல்லை.' : '🔒 Zero spam guarantee. Direct response from our Colombo engineering team.'}
                  </p>

                </form>
              )}

            </div>
          </div>

          {/* RIGHT: Office Location, Hours & Map (5 Cols) */}
          <div className="contact-main-column lg:col-span-5 w-full">
            
            {/* 1. Google Map & Office Card */}
            <div className="contact-map-card">
              
              <div className="contact-map-frame relative w-full bg-slate-950 overflow-hidden">
                <iframe
                  title="Raxwo (PVT) LTD Office Location Map"
                  src="https://maps.google.com/maps?q=Raxwo%20(PVT)%20LTD%2071%2F1%2F4%20Wathurugama%20Rd%20Gampaha&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  className="w-full h-full opacity-95 hover:opacity-100 transition-opacity"
                ></iframe>
                
                {/* Floating Map Info Overlay Card (Matches Google Maps Widget in Photo) */}
                <div className="contact-map-overlay absolute top-3 left-3 right-3 sm:right-auto sm:max-w-[280px] p-3 z-10 text-left">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-brand-ink dark:text-white leading-tight">
                        Raxwo (PVT) LTD
                      </h4>
                      <p className="text-[11px] text-brand-muted dark:text-slate-400 mt-0.5 line-clamp-1">
                        71/1/4 Wathurugama Rd, Gampaha 11870...
                      </p>
                    </div>
                  </div>
                  
                  {/* Rating line */}
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs font-bold text-brand-ink dark:text-white">
                    <span>5.0</span>
                    <div className="flex items-center text-[#fbbc04]">
                      <Star className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
                    </div>
                    <span className="text-brand-muted dark:text-slate-400 font-normal text-[11px]">(3)</span>
                    <span className="text-slate-400 text-[10px] ml-0.5" title="Google rating details">ⓘ</span>
                  </div>

                  {/* Open in Maps & Directions */}
                  <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-action contact-action-primary flex-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Open in Maps</span>
                    </a>
                    <a
                      href="https://www.google.com/maps/dir//Raxwo+(PVT)+LTD,+71/1/4+Wathurugama+Rd,+Gampaha"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Get Directions"
                      className="contact-action contact-map-directions"
                    >
                      <Navigation className="w-3.5 h-3.5 fill-current" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-office-details">
                <div className="contact-office-info flex items-start gap-3.5">
                  <Building2 className="w-5 h-5 contact-office-icon shrink-0 mt-0.5" />
                  <div>
                    <strong className={`block ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                      {lang === 'si' ? 'ප්‍රධාන කාර්යාලය:' : lang === 'ta' ? 'தலைமை அலுவலகம்:' : 'Head Office:'}
                    </strong>
                    <span className={isDark ? 'text-slate-300' : 'text-brand-muted'}>
                      {lang === 'si' ? '71/1/4 වතුරගම පාර, ගම්පහ, ශ්‍රී ලංකාව' : lang === 'ta' ? '71/1/4 வதுருகம வீதி, கம்பஹா, இலங்கை' : '71/1/4 Wathurugama Rd, Gampaha, Sri Lanka'}
                    </span>
                  </div>
                </div>

                <div className="contact-office-info flex items-start gap-3.5">
                  <Clock className="w-5 h-5 contact-office-icon shrink-0 mt-0.5" />
                  <div>
                    <strong className={`block ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                      {lang === 'si' ? 'සේවා කාලය:' : lang === 'ta' ? 'வேலை நேரம்:' : 'Business Hours:'}
                    </strong>
                    <span className={`block ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>
                      {lang === 'si' ? 'සඳුදා සිට සිකුරාදා දක්වා' : lang === 'ta' ? 'திங்கள் முதல் வெள்ளி வரை' : 'Monday – Friday'}
                    </span>
                    <span className={`block ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>
                      {lang === 'si' ? 'පෙ.ව. 8:30 – ප.ව. 6:30' : lang === 'ta' ? 'காலை 8:30 – மாலை 6:30' : '8:30 AM – 6:30 PM'}
                    </span>
                  </div>
                </div>

                <div className="contact-office-info flex items-start gap-3.5">
                  <Headphones className="w-5 h-5 contact-office-icon shrink-0 mt-0.5" />
                  <div>
                    <strong className={`block ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                      {lang === 'si' ? 'පාරිභෝගික සේවාව:' : lang === 'ta' ? 'வாடிக்கையாளர் ஆதரவு:' : 'Customer Support:'}
                    </strong>
                    <span className={isDark ? 'text-slate-300' : 'text-brand-muted'}>
                      {lang === 'si' ? '24/7 පාරිභෝගික සේවාව සපයනු ලැබේ.' : lang === 'ta' ? '24/7 வாடிக்கையாளர் ஆதரவு கிடைக்கும்.' : '24/7 Customer Support Available'}
                    </span>
                  </div>
                </div>

                <div className="contact-office-info flex items-start gap-3.5">
                  <Mail className="w-5 h-5 contact-office-icon shrink-0 mt-0.5" />
                  <div>
                    <strong className={`block ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                      {lang === 'si' ? 'අපට විද්‍යුත් තැපෑලක් එවන්න:' : lang === 'ta' ? 'எங்களுக்கு மின்னஞ்சல் அனுப்பவும்:' : 'Email Us:'}
                    </strong>
                    <a href="mailto:contact@raxwo.net" className={isDark ? 'text-slate-300' : 'text-brand-muted'}>
                      contact@raxwo.net
                    </a>
                  </div>
                </div>

                <div className="contact-office-actions pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-action"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{lang === 'si' ? 'Google සිතියම' : lang === 'ta' ? 'Google வரைபடம்' : 'Open in Maps'}</span>
                  </a>
                  <a
                    href="https://www.google.com/maps/dir//Raxwo+(PVT)+LTD,+71/1/4+Wathurugama+Rd,+Gampaha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-action"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{lang === 'si' ? 'මඟ පෙන්වීම්' : lang === 'ta' ? 'திசைகள்' : 'Get Directions'}</span>
                  </a>
                </div>
              </div>

            </div>

            {/* 2. Google Reviews Card (Exact Match to Reference Widget) */}
            <div className={`contact-review-card p-6 sm:p-7 rounded-3xl border shadow-xl transition-all ${
              isDark ? 'bg-[#0a0f24]/95 border-slate-800' : 'bg-white border-brand-border'
            }`}>
              
              {/* Header: Company + Stars + Write Review Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center gap-3.5">
                  <img 
                    src="/reviews/raxwo-office.jpg"
                    alt="Raxwo (PVT) LTD."
                    className="w-12 h-12 rounded-xl object-cover border border-brand-border dark:border-slate-700 shrink-0 shadow-sm"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div>
                    <h3 className={`text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                      Raxwo (PVT) LTD.
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-0.5 text-[#fbbc04]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#fbbc04] text-[#fbbc04]" />
                        ))}
                      </div>
                      <span className={`text-xs font-bold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        2 Google reviews
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href="https://search.google.com/local/writereview?placeid=ChIJsYkM3zr_4joRR7-Gq67e8rc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all text-center self-start sm:self-auto cursor-pointer shadow-sm ${
                    isDark 
                      ? 'public-dark-action bg-slate-900 hover:bg-slate-800 text-white border-slate-700 hover:border-slate-600'
                      : 'bg-white hover:bg-brand-tint text-slate-800 border-slate-300 hover:border-slate-400'
                  }`}
                >
                  {lang === 'si' ? 'සමාලෝචනයක් ලියන්න' : lang === 'ta' ? 'விமர்சனம் எழுதவும்' : 'Write a review'}
                </a>
              </div>

              {/* Review Cards List */}
              <div className="space-y-4 pt-5">
                
                {/* Review 1: Ashen Vishwajith */}
                <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isDark ? 'bg-slate-900/60 border-slate-800/90' : 'bg-brand-tint/80 border-brand-border/80'
                }`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#795548] text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-sm overflow-hidden relative">
                        <img 
                          src="/reviews/ashen-vishwajith.jpg" 
                          alt="Ashen Vishwajith"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center -z-10">A</span>
                      </div>
                      <div>
                        <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                          Ashen Vishwajith
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {lang === 'si' ? 'වසර 2කට පෙර' : lang === 'ta' ? '2 ஆண்டுகளுக்கு முன்' : '2 years ago'}
                        </div>
                      </div>
                    </div>

                    {/* Google G Logo */}
                    <div className="shrink-0" title="Posted on Google">
                      <svg viewBox="0 0 24 24" className="w-5 h-5">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                      </svg>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 mt-2.5 mb-2">
                    <div className="flex items-center gap-0.5 text-[#fbbc04]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
                      ))}
                    </div>
                    {/* Blue Verified Badge */}
                    <svg className="w-3.5 h-3.5 text-[#1a73e8] fill-[#1a73e8]" viewBox="0 0 20 20" title="Verified Google Review">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>

                  <p className="text-xs sm:text-sm text-brand-muted italic">
                    {lang === 'si' ? 'මෙම පරිශීලකයා ඇගයීමක් පමණක් සටහන් කර ඇත.' : lang === 'ta' ? 'இந்த பயனர் மதிப்பீட்டை மட்டுமே வழங்கியுள்ளார்.' : 'This user only left a rating.'}
                  </p>
                </div>

                {/* Review 2: Kaveesh Shaluka */}
                <div className={`p-4 sm:p-5 rounded-2xl border transition-all ${
                  isDark ? 'bg-slate-900/60 border-slate-800/90' : 'bg-brand-tint/80 border-brand-border/80'
                }`}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-700 text-white font-bold flex items-center justify-center shrink-0 shadow-sm text-sm overflow-hidden relative">
                        <img 
                          src="/reviews/kaveesh-shaluka.jpg" 
                          alt="Kaveesh Shaluka"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                        <span className="absolute inset-0 flex items-center justify-center -z-10">K</span>
                      </div>
                      <div>
                        <div className={`text-sm font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                          Kaveesh Shaluka
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {lang === 'si' ? 'වසර 2කට පෙර' : lang === 'ta' ? '2 ஆண்டுகளுக்கு முன்' : '2 years ago'}
                        </div>
                      </div>
                    </div>

                    {/* Google G Logo */}
                    <div className="shrink-0" title="Posted on Google">
                      <svg viewBox="0 0 24 24" className="w-5 h-5">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                      </svg>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 mt-2.5 mb-2">
                    <div className="flex items-center gap-0.5 text-[#fbbc04]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
                      ))}
                    </div>
                    {/* Blue Verified Badge */}
                    <svg className="w-3.5 h-3.5 text-[#1a73e8] fill-[#1a73e8]" viewBox="0 0 20 20" title="Verified Google Review">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>

                  <p className={`text-xs sm:text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                    Highly Recommended Services
                  </p>
                </div>

              </div>

              {/* Bottom Link to Google Maps Reviews */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <a
                  href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a73e8] hover:text-[#1557b0] dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                  <span>{lang === 'si' ? 'Google Maps හි සියලුම සමාලෝචන බලන්න' : lang === 'ta' ? 'Google வரைபடத்தில் அனைத்து மதிப்புரைகளையும் காண்க' : 'View all verified reviews on Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

            {/* Trust Highlights */}
            <div className={`contact-trust-card p-7 rounded-3xl border ${
              isDark ? 'bg-[#0a0f24]/95 border-slate-800' : 'bg-white border-brand-border'
            }`}>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2 text-brand-accent">
                <ShieldCheck className="w-4 h-4" />
                <span>{lang === 'si' ? 'Raxwo තෝරාගත යුත්තේ ඇයි' : lang === 'ta' ? 'Raxwo-வை ஏன் தேர்ந்தெடுக்க வேண்டும்' : 'Why Partner with Raxwo'}</span>
              </h4>

              <div className="space-y-3.5 text-xs sm:text-sm">
                {(lang === 'si' ? [
                  { title: '100% පූර්ණ හිමිකාරිත්වය', desc: 'එක්වරක් පමණක් ගෙවන්න, මාසික ගාස්තු නොමැතිව සදහටම හිමිකරගන්න.' },
                  { title: 'අන්තර්ජාලය නොමැතිවත් ක්‍රියාකාරීත්වය (Offline)', desc: 'අන්තර්ජාලය විසන්ධි වුවද බිල්පත් සහ POS පද්ධතිය බාධාවකින් තොරව ක්‍රියා කරයි.' },
                  { title: 'ශ්‍රී ලාංකීය විශේෂඥ කණ්ඩායම', desc: 'ඕනෑම ගැටලුවකට සෘජු WhatsApp සහ දුරකථන තාක්ෂණික සහාය.' }
                ] : lang === 'ta' ? [
                  { title: '100% நிரந்தர உரிமை', desc: 'ஒரு முறை செலுத்துங்கள், மாதாந்திர கட்டணமின்றி நிரந்தரமாக சொந்தமாக்குங்கள்.' },
                  { title: 'ஆஃப்லைன் நம்பகத்தன்மை', desc: 'இணையம் இல்லாதபோதும் பில்லிங் மற்றும் POS கவுண்டர்கள் இயங்கும்.' },
                  { title: 'அர்ப்பணிப்புள்ள இலங்கை குழு', desc: 'உங்களுக்கு உதவி தேவைப்படும் போதெல்லாம் நேரடி WhatsApp மற்றும் தொலைபேசி உதவி.' }
                ] : [
                  { title: '100% Perpetual Ownership', desc: 'Pay once, own the software forever without monthly seat taxes.' },
                  { title: 'Local Offline Reliability', desc: 'Bills and POS counters never stop, even during internet outages.' },
                  { title: 'Dedicated Sri Lankan Team', desc: 'Direct WhatsApp and phone assistance whenever you need help.' }
                ]).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      ✓
                    </div>
                    <div>
                      <strong className={`block ${isDark ? 'text-white' : 'text-brand-ink'}`}>{item.title}</strong>
                      <span className={isDark ? 'text-slate-400' : 'text-brand-muted'}>{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. WHY CONTACT RAXWO */}
      <section className="contact-why-section w-full px-4 sm:px-8 lg:px-16 xl:px-20">
        <div className="contact-why-inner max-w-6xl mx-auto">
          <div className="text-center mb-8">
            {lang === 'si' && <span className="reference-label">අපගේ සේවාව</span>}
            <h2 className={`contact-section-title text-2xl sm:text-3xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-brand-ink'}`}>
              {lang === 'si' ? <><span className="sinhala-heading-latin">Raxwo</span> <span className="contact-section-accent">අමතන්නේ ඇයි?</span></> : lang === 'ta' ? 'Raxwo-வை ஏன் தொடர்பு கொள்ள வேண்டும்?' : <>Why Contact <span className="contact-section-accent">Raxwo?</span></>}
            </h2>
            {lang === 'si' && <span className="our-products-underline" aria-hidden="true" />}
          </div>

          <div className="contact-why-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                tone: 'gold',
                title: lang === 'si' ? 'කඩිනම් ප්‍රතිචාර' : lang === 'ta' ? 'விரைவான பதில்' : 'Quick Response',
                desc: lang === 'si' ? 'සාමාන්‍යයෙන් පැය කිහිපයක් ඇතුළත ප්‍රතිචාර දක්වමු.' : lang === 'ta' ? 'பொதுவாக சில மணி நேரங்களுக்குள் பதிலளிப்போம்.' : 'We typically respond within a few hours.'
              },
              {
                icon: Users,
                tone: 'green',
                title: lang === 'si' ? 'විශේෂඥ උපදේශනය' : lang === 'ta' ? 'நிபுணர் ஆலோசனை' : 'Expert Consultation',
                desc: lang === 'si' ? 'පළපුරුදු මෘදුකාංග ඉංජිනේරුවන්ගෙන් නිවැරදි උපදෙස් ලබාගන්න.' : lang === 'ta' ? 'அனுபவம் வாய்ந்த மென்பொருள் பொறியாளர்களிடம் ஆலோசனை பெறுங்கள்.' : 'Get advice from experienced software engineers.'
              },
              {
                icon: Layers,
                tone: 'violet',
                title: lang === 'si' ? 'නිවැරදි විසඳුම' : lang === 'ta' ? 'சரியான தீர்வு' : 'Right Solution',
                desc: lang === 'si' ? 'ඔබගේ ව්‍යාපාරික අවශ්‍යතාවයට ගැලපෙන විසඳුමක්.' : lang === 'ta' ? 'உங்கள் வணிகத் தேவைகளுக்கேற்ற தீர்வு.' : 'A solution tailored to your exact business needs.'
              },
              {
                icon: Headphones,
                tone: 'blue',
                title: lang === 'si' ? 'අඛණ්ඩ සහාය' : lang === 'ta' ? 'தொடர் ஆதரவு' : 'Ongoing Support',
                desc: lang === 'si' ? 'ස්ථාපනයේ සිට දිගුකාලීන ක්‍රියාකාරීත්වය දක්වා මඟපෙන්වීම.' : lang === 'ta' ? 'அமைப்பிலிருந்து நீண்டகால இயக்கம் வரை வழிகாட்டுதல்.' : 'Guidance from setup to long-term operation.'
              }
            ].map(({ icon: Icon, tone, title, desc }) => (
              <article key={title} className={`contact-why-item ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                <div className={`contact-why-icon contact-icon-${tone}`}><Icon className="w-5 h-5" aria-hidden="true" /></div>
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className={`mt-1 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GOOGLE REVIEWS */}
      <section className="contact-reviews-section w-full px-4 sm:px-8 lg:px-16 xl:px-20">
        <div className="contact-reviews-panel max-w-6xl mx-auto">
          <div className="contact-reviews-intro">
            <div className="contact-google-mark" aria-hidden="true">G</div>
            <div>
              <h2 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-brand-ink'}`}>Google Reviews</h2>
              <p className={`mt-1 text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>
                {lang === 'si' ? 'Raxwo පිළිබඳ අපගේ ගනුදෙනුකරුවන්ගේ අදහස් බලන්න.' : lang === 'ta' ? 'Raxwo பற்றி எங்கள் வாடிக்கையாளர்கள் கூறுவதைப் பாருங்கள்.' : 'See what our clients say about Raxwo on Google Maps.'}
              </p>
              <a
                href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-reviews-link"
              >
                {lang === 'si' ? 'සියලු සමාලෝචන බලන්න' : lang === 'ta' ? 'அனைத்து மதிப்புரைகளையும் காண்க' : 'View verified reviews'}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://search.google.com/local/writereview?placeid=ChIJsYkM3zr_4joRR7-Gq67e8rc"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-reviews-write"
              >
                {lang === 'si' ? 'සමාලෝචනයක් ලියන්න' : lang === 'ta' ? 'விமர்சனம் எழுதவும்' : 'Write a review'}
              </a>
            </div>
          </div>

          <div className="contact-review-items">
            {[
              { name: 'Ashen Vishwajith', image: '/reviews/ashen-vishwajith.jpg', quote: 'This user only left a rating.' },
              { name: 'Kaveesh Shaluka', image: '/reviews/kaveesh-shaluka.jpg', quote: 'Highly Recommended Services' }
            ].map((review) => (
              <article key={review.name} className={`contact-review-item ${isDark ? 'text-white' : 'text-brand-ink'}`}>
                <div className="flex items-center gap-3">
                  <img src={review.image} alt={review.name} className="contact-review-avatar" />
                  <div>
                    <h3 className="text-sm font-bold">{review.name}</h3>
                    <p className="text-[11px] text-slate-400">{lang === 'si' ? 'වසර 2කට පෙර' : lang === 'ta' ? '2 ஆண்டுகளுக்கு முன்' : '2 years ago'}</p>
                  </div>
                </div>
                <div className="contact-review-stars" aria-label="5 star review">
                  {[...Array(5)].map((_, index) => <Star key={index} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className={`text-xs italic ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>{review.quote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OurProducts lang={lang} />
      <ClientLogos lang={lang} maxClients={30} cardLayout />

      {/* 4. FREQUENTLY ASKED QUESTIONS (Clean & Spacious Accordion) */}
      <section id="contact-faq" className="w-full px-4 sm:px-8 lg:px-16 xl:px-20">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-10">
            <span className={lang === 'si' ? 'reference-label' : `inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-4 shadow-sm ${
              isDark ? 'bg-white text-brand-ink' : 'bg-[#0a0f24] text-white'
            }`}>
              {lang === 'si' ? 'පොදු ප්‍රශ්න' : lang === 'ta' ? 'பொதுவான கேள்விகள்' : 'FAQ'}
            </span>
            <h2 className={`contact-faq-title ${isDark ? 'text-white' : 'text-brand-ink'}`}>
              {lang === 'si' ? 'නිතර අසන' : lang === 'ta' ? 'அடிக்கடி கேட்கப்படும்' : 'Frequently Asked'}
              <span className="contact-faq-accent block mt-1">
                {lang === 'si' ? 'ප්‍රශ්න සහ පිළිතුරු' : lang === 'ta' ? 'கேள்விகள் மற்றும் பதில்கள்' : 'Questions & Answers'}
              </span>
            </h2>
            {lang === 'si' && <span className="our-products-underline" aria-hidden="true" />}
            <p className={`text-sm mt-3 max-w-xl mx-auto leading-relaxed ${isDark ? 'text-slate-300' : 'text-brand-muted'}`}>
              {lang === 'si' ? 'අපගේ මෘදුකාංග, බලපත්‍ර සහ දෘඩාංග පිළිබඳ පොදු ප්‍රශ්න.' : lang === 'ta' ? 'மென்பொருள், உரிமங்கள் மற்றும் வன்பொருள் பற்றிய பொதுவான கேள்விகள்.' : 'Common questions about our software deployments, licenses, and hardware.'}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isDark 
                      ? 'bg-[#0a0f24]/90 border-slate-800' 
                      : 'bg-white border-brand-border shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className={`text-sm sm:text-base font-bold transition-colors ${
                      isOpen ? 'text-brand-accent' : isDark ? 'text-white' : 'text-brand-ink'
                    }`}>
                      {faq.q}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 bg-brand-link text-white' : isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className={`site-description px-5 sm:px-6 pb-6 pt-1 text-sm leading-relaxed border-t ${
                      isDark ? 'text-slate-300 border-slate-800/80' : 'text-brand-muted border-slate-100'
                    }`}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
}
