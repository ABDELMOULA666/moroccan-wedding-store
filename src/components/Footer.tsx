import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { StoreData } from '../types';

function IgIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="4"/></svg>;
}
function FbIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
}
function TikIcon({ size = 18 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.89a8.28 8.28 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.3z"/></svg>;
}

interface Props {
  data: StoreData;
  onAdminClick: () => void;
}

export default function Footer({ data, onAdminClick }: Props) {
  const sm = data.settings.socialMedia;
  const hasFacebook = sm.facebookUrl && sm.facebookUrl !== 'https://facebook.com/';
  const hasInstagram = sm.instagramUrl && sm.instagramUrl !== 'https://instagram.com/';
  const hasTiktok = sm.tiktokUrl && sm.tiktokUrl !== 'https://tiktok.com/@';

  return (
    <footer className="bg-dark-lighter border-t border-gold/5">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Store info */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              <span className="text-gradient-gold">BILAL</span>
              <span className="text-cream"> STYLE</span>
            </h3>
            <p className="text-cream/40 text-sm leading-relaxed mb-6">
              متجر متخصص في ملابس الأعراس المغربية التقليدية والحديثة. نوفر لكم أرقى التشكيلات للبيع والكراء.
            </p>
            <div className="flex gap-2.5">
              {hasFacebook && (
                <a href={sm.facebookUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400/50 hover:text-blue-400 hover:bg-blue-500/20 transition-all">
                  <FbIcon size={17} />
                </a>
              )}
              {hasInstagram && (
                <a href={sm.instagramUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400/50 hover:text-pink-400 hover:bg-pink-500/20 transition-all">
                  <IgIcon size={17} />
                </a>
              )}
              {hasTiktok && (
                <a href={sm.tiktokUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-cream/5 flex items-center justify-center text-cream/30 hover:text-cream hover:bg-cream/10 transition-all">
                  <TikIcon size={17} />
                </a>
              )}
              <a href={`https://wa.me/${data.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400/50 hover:text-green-400 hover:bg-green-500/20 transition-all">
                <MessageCircle size={17} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-cream font-bold text-lg mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {[
                { href: '#home', label: 'الرئيسية' },
                { href: '#products', label: 'المنتجات' },
                { href: '#about', label: 'من نحن' },
                { href: '#contact', label: 'اتصل بنا' },
              ].map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream/40 hover:text-gold transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/30" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products categories */}
          <div>
            <h4 className="text-cream font-bold text-lg mb-6">المنتجات</h4>
            <ul className="space-y-3">
              {[
                { href: '#products', label: 'تكشيطة' },
                { href: '#products', label: 'قفطان' },
                { href: '#products', label: 'كستيمات رجالية' },
                { href: '#products', label: 'عرض الكل' },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-cream/40 hover:text-gold transition-colors text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/30" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream font-bold text-lg mb-6">تواصل معنا</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-gold flex-shrink-0" />
                <span className="text-cream/40 text-sm" dir="ltr">{data.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-gold flex-shrink-0" />
                <span className="text-cream/40 text-sm" dir="ltr">{data.contact.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-gold flex-shrink-0 mt-1" />
                <span className="text-cream/40 text-sm">{data.contact.address}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="gold-line" />

      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-cream/20 text-sm">
          © {new Date().getFullYear()} {data.settings.storeName}. جميع الحقوق محفوظة
        </p>
        <button
          onClick={onAdminClick}
          className="text-cream/15 hover:text-gold/50 transition-colors text-xs"
        >
          لوحة التحكم
        </button>
      </div>
    </footer>
  );
}
