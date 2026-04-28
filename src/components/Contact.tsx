import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { ContactData, SocialMediaData } from '../types';

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.89a8.28 8.28 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.3z"/>
    </svg>
  );
}

interface Props {
  data: ContactData;
  socialMedia: SocialMediaData;
}

export default function Contact({ data, socialMedia }: Props) {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `مرحبا، أريد الاستفسار:\n\nالاسم: ${formData.name}\nالهاتف: ${formData.phone}\nالرسالة: ${formData.message}`;
    window.open(`https://wa.me/${data.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setFormData({ name: '', phone: '', message: '' });
  };

  const hasFacebook = socialMedia.facebookUrl && socialMedia.facebookUrl !== 'https://facebook.com/';
  const hasInstagram = socialMedia.instagramUrl && socialMedia.instagramUrl !== 'https://instagram.com/';
  const hasTiktok = socialMedia.tiktokUrl && socialMedia.tiktokUrl !== 'https://tiktok.com/@';

  return (
    <section id="contact" className="py-20 md:py-28 px-4 relative">
      <div className="absolute inset-0 moroccan-pattern opacity-20" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold/60 text-sm font-medium tracking-wider">نسعد بتواصلكم</span>
          <h2 className="text-3xl md:text-5xl font-bold text-cream mt-3">اتصل بنا</h2>
          <div className="flex items-center justify-center gap-4 mt-5">
            <div className="w-12 h-px bg-gold" />
            <div className="w-2 h-2 rotate-45 bg-gold" />
            <div className="w-12 h-px bg-gold" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Form */}
          <div className="glass-gold rounded-3xl p-8 md:p-10">
            <h3 className="text-xl font-bold text-cream mb-6">أرسل لنا رسالة</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-cream/60 text-sm mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-dark/50 border border-gold/15 rounded-xl px-5 py-3.5 text-cream placeholder:text-cream/20"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>
              <div>
                <label className="block text-cream/60 text-sm mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full bg-dark/50 border border-gold/15 rounded-xl px-5 py-3.5 text-cream placeholder:text-cream/20"
                  placeholder="+212 6XX XXX XXX"
                  dir="ltr"
                />
              </div>
              <div>
                <label className="block text-cream/60 text-sm mb-2">الرسالة</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-dark/50 border border-gold/15 rounded-xl px-5 py-3.5 text-cream resize-none placeholder:text-cream/20"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-dark py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
              >
                <Send size={18} />
                {sent ? 'تم الإرسال ✓' : 'إرسال الرسالة'}
              </button>
            </form>
          </div>

          {/* Contact info */}
          <div className="space-y-6">
            <div className="glass-gold rounded-2xl p-6 flex items-start gap-4 group hover:bg-gold/10 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/25 transition-colors">
                <Phone size={20} className="text-gold" />
              </div>
              <div>
                <h4 className="text-cream font-bold mb-1">الهاتف</h4>
                <p className="text-cream/50 text-sm" dir="ltr">{data.phone}</p>
              </div>
            </div>

            <div className="glass-gold rounded-2xl p-6 flex items-start gap-4 group hover:bg-gold/10 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/25 transition-colors">
                <Mail size={20} className="text-gold" />
              </div>
              <div>
                <h4 className="text-cream font-bold mb-1">البريد الإلكتروني</h4>
                <p className="text-cream/50 text-sm" dir="ltr">{data.email}</p>
              </div>
            </div>

            <div className="glass-gold rounded-2xl p-6 flex items-start gap-4 group hover:bg-gold/10 transition-all">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/25 transition-colors">
                <MapPin size={20} className="text-gold" />
              </div>
              <div>
                <h4 className="text-cream font-bold mb-1">العنوان</h4>
                <p className="text-cream/50 text-sm">{data.address}</p>
              </div>
            </div>

            <div className="glass-gold rounded-2xl p-6 flex items-start gap-4 group hover:bg-gold/10 transition-all">
              <div className="w-12 h-12 rounded-xl bg-green-500/15 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500/25 transition-colors">
                <MessageCircle size={20} className="text-green-400" />
              </div>
              <div>
                <h4 className="text-cream font-bold mb-1">واتساب</h4>
                <a
                  href={`https://wa.me/${data.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400/70 hover:text-green-400 text-sm transition-colors"
                  dir="ltr"
                >
                  {data.phone}
                </a>
              </div>
            </div>

            {/* Social links */}
            {(hasFacebook || hasInstagram || hasTiktok) && (
              <div className="pt-4">
                <h4 className="text-cream/40 text-sm font-medium mb-3">تابعونا على</h4>
                <div className="flex gap-3">
                  {hasFacebook && (
                    <a
                      href={socialMedia.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400/60 hover:text-blue-400 hover:bg-blue-500/20 transition-all"
                      title="Facebook"
                    >
                      <FacebookIcon size={20} />
                    </a>
                  )}
                  {hasInstagram && (
                    <a
                      href={socialMedia.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400/60 hover:text-pink-400 hover:bg-pink-500/20 transition-all"
                      title="Instagram"
                    >
                      <InstagramIcon size={20} />
                    </a>
                  )}
                  {hasTiktok && (
                    <a
                      href={socialMedia.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-cream/5 flex items-center justify-center text-cream/40 hover:text-cream hover:bg-cream/10 transition-all"
                      title="TikTok"
                    >
                      <TikTokIcon size={20} />
                    </a>
                  )}
                  <a
                    href={`https://wa.me/${data.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400/50 hover:text-green-400 hover:bg-green-500/20 transition-all"
                    title="WhatsApp"
                  >
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
