import { useState, useRef } from 'react';
import { Lock, Shield, Mail, Eye, EyeOff, AlertTriangle, Crown, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Props {
  onSuccess: () => void;
}

export default function LockScreen({ onSuccess }: Props) {
  const { isSetup, login, setup, isLockedOut, lockoutRemaining, remainingAttempts, getRecoveryHint } = useAuth();

  // Login state
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Setup state
  const [setupPin, setSetupPin] = useState('');
  const [setupConfirm, setSetupConfirm] = useState('');
  const [setupEmail, setSetupEmail] = useState('');
  const [setupStep, setSetupStep] = useState<'pin' | 'confirm' | 'email'>('pin');
  const [showPin, setShowPin] = useState(false);
  const [setupError, setSetupError] = useState('');

  // Change PIN from inside dashboard
  const handleLogin = async () => {
    if (pin.length !== 6) return;
    setLoading(true);
    setError('');
    try {
      const success = await login(pin);
      if (success) {
        onSuccess();
      } else {
        setError(`رمز PIN خاطئ! (${remainingAttempts - 1} محاولات متبقية)`);
        setPin('');
        pinRefs.current[0]?.focus();
      }
    } catch {
      setError('حدث خطأ، حاول مرة أخرى');
    }
    setLoading(false);
  };

  const handleSetupComplete = async () => {
    if (setupPin.length !== 6) { setSetupError('رمز PIN يجب أن يتكون من 6 أرقام'); return; }
    if (setupPin !== setupConfirm) { setSetupError('الرمزان غير متطابقين'); return; }
    if (!setupEmail.trim() || !setupEmail.includes('@')) { setSetupError('يرجى إدخال بريد إلكتروني صحيح'); return; }
    setSetupError('');
    await setup(setupPin, setupEmail.trim());
    onSuccess();
  };

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  // ===== SETUP MODE =====
  if (!isSetup) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060614]">
        <div className="absolute inset-0 moroccan-pattern opacity-30" />
        <div className="relative z-10 w-full max-w-md px-6">
          {/* Logo */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mx-auto mb-5 shadow-2xl shadow-gold/20">
              <Crown size={36} className="text-dark" />
            </div>
            <h1 className="text-3xl font-bold text-gradient-gold" style={{ fontFamily: "'Playfair Display', serif" }}>BILAL STYLE</h1>
            <p className="text-cream/30 text-sm mt-2">إعداد لوحة التحكم لأول مرة</p>
          </div>

          <div className="bg-[#0d0d25] rounded-3xl border border-gold/10 p-8 shadow-2xl">
            {setupStep === 'pin' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <Lock size={24} className="text-gold" />
                  </div>
                  <h2 className="text-cream text-lg font-bold">إنشاء رمز PIN</h2>
                  <p className="text-cream/30 text-sm mt-1">أدخل رمزاً من 6 أرقام لحماية لوحة التحكم</p>
                </div>
                <div>
                  <label className="block text-cream/50 text-xs mb-2 font-medium">رمز PIN (6 أرقام)</label>
                  <div className="relative">
                    <input
                      type={showPin ? "text" : "password"}
                      inputMode="numeric"
                      maxLength={6}
                      value={setupPin}
                      onChange={e => { const v = e.target.value.replace(/\D/g, ''); setSetupPin(v); setSetupError(''); }}
                      className="w-full bg-[#080818] border border-gold/15 rounded-xl px-5 py-4 text-cream text-2xl text-center tracking-[0.5em] font-mono placeholder:text-cream/10 placeholder:tracking-normal focus:border-gold/30"
                      placeholder="••••••"
                      autoFocus
                    />
                    <button onClick={() => setShowPin(!showPin)} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/20 hover:text-cream/40 transition-colors">
                      {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                {setupError && <p className="text-red-400 text-xs text-center">{setupError}</p>}
                <button
                  onClick={() => { if (setupPin.length === 6) { setSetupStep('confirm'); setSetupError(''); } else setSetupError('أدخل 6 أرقام'); }}
                  className="w-full bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark py-4 rounded-xl font-bold text-sm shadow-lg shadow-gold/10 transition-all"
                >
                  التالي
                </button>
              </div>
            )}

            {setupStep === 'confirm' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                    <Shield size={24} className="text-gold" />
                  </div>
                  <h2 className="text-cream text-lg font-bold">تأكيد رمز PIN</h2>
                  <p className="text-cream/30 text-sm mt-1">أعد إدخال نفس الرمز للتأكيد</p>
                </div>
                <div>
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    value={setupConfirm}
                    onChange={e => { setSetupConfirm(e.target.value.replace(/\D/g, '')); setSetupError(''); }}
                    className="w-full bg-[#080818] border border-gold/15 rounded-xl px-5 py-4 text-cream text-2xl text-center tracking-[0.5em] font-mono placeholder:text-cream/10 placeholder:tracking-normal focus:border-gold/30"
                    placeholder="••••••"
                    autoFocus
                  />
                </div>
                {setupError && <p className="text-red-400 text-xs text-center">{setupError}</p>}
                <div className="flex gap-3">
                  <button onClick={() => { setSetupStep('pin'); setSetupConfirm(''); }} className="flex-1 py-4 rounded-xl border border-cream/10 text-cream/40 text-sm hover:bg-cream/5 transition-all">رجوع</button>
                  <button
                    onClick={() => { if (setupConfirm === setupPin) { setSetupStep('email'); setSetupError(''); } else { setSetupError('الرمزان غير متطابقين'); setSetupConfirm(''); } }}
                    className="flex-1 bg-gradient-to-l from-gold to-gold-dark text-dark py-4 rounded-xl font-bold text-sm shadow-lg shadow-gold/10 transition-all"
                  >تأكيد</button>
                </div>
              </div>
            )}

            {setupStep === 'email' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                    <Mail size={24} className="text-blue-400" />
                  </div>
                  <h2 className="text-cream text-lg font-bold">ربط البريد الإلكتروني</h2>
                  <p className="text-cream/30 text-sm mt-1">سيتم استخدامه لاستعادة رمز PIN في حال نسيانه</p>
                </div>
                <div>
                  <label className="block text-cream/50 text-xs mb-2 font-medium">البريد الإلكتروني</label>
                  <input
                    type="email"
                    value={setupEmail}
                    onChange={e => { setSetupEmail(e.target.value); setSetupError(''); }}
                    className="w-full bg-[#080818] border border-gold/15 rounded-xl px-5 py-4 text-cream text-sm focus:border-gold/30"
                    placeholder="example@email.com"
                    dir="ltr"
                    autoFocus
                  />
                </div>
                {setupError && <p className="text-red-400 text-xs text-center">{setupError}</p>}
                <div className="flex gap-3">
                  <button onClick={() => { setSetupStep('confirm'); }} className="flex-1 py-4 rounded-xl border border-cream/10 text-cream/40 text-sm hover:bg-cream/5 transition-all">رجوع</button>
                  <button
                    onClick={handleSetupComplete}
                    className="flex-1 bg-gradient-to-l from-gold to-gold-dark hover:from-gold-light hover:to-gold text-dark py-4 rounded-xl font-bold text-sm shadow-lg shadow-gold/10 transition-all"
                  >تفعيل الحماية</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===== LOGIN MODE =====
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060614]">
      <div className="absolute inset-0 moroccan-pattern opacity-30" />

      <div className="relative z-10 w-full max-w-sm px-6">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-gold/20">
            <Lock size={28} className="text-dark" />
          </div>
          <h1 className="text-2xl font-bold text-gradient-gold" style={{ fontFamily: "'Playfair Display', serif" }}>BILAL STYLE</h1>
          <p className="text-cream/25 text-sm mt-1">لوحة التحكم محمية</p>
        </div>

        <div className="bg-[#0d0d25] rounded-3xl border border-gold/10 p-8 shadow-2xl">
          <div className="text-center mb-6">
            <h2 className="text-cream text-lg font-bold">أدخل رمز PIN</h2>
            <p className="text-cream/25 text-xs mt-1">أدخل الرمز المكون من 6 أرقام للدخول</p>
          </div>

          {/* PIN Dots */}
          <div className="flex justify-center gap-3 mb-6">
            {[0, 1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`w-10 h-12 rounded-xl border-2 flex items-center justify-center text-xl font-mono font-bold transition-all duration-200 ${
                i < pin.length
                  ? 'bg-gold/15 border-gold/40 text-gold'
                  : 'bg-[#080818] border-gold/10 text-cream/10'
              }`}>
                {i < pin.length ? (showPin ? pin[i] : '●') : ''}
              </div>
            ))}
          </div>

          {/* Hidden input */}
          <input
            type={showPin ? "text" : "password"}
            inputMode="numeric"
            maxLength={6}
            value={pin}
            onChange={e => {
              const v = e.target.value.replace(/\D/g, '');
              setPin(v);
              setError('');
            }}
            onKeyDown={e => { if (e.key === 'Enter' && pin.length === 6) handleLogin(); }}
            className="w-full bg-[#080818] border border-gold/15 rounded-xl px-5 py-4 text-cream text-xl text-center tracking-[0.5em] font-mono focus:border-gold/30"
            autoFocus
            disabled={isLockedOut}
          />

          <div className="flex items-center justify-center gap-2 mt-3">
            <button onClick={() => setShowPin(!showPin)} className="text-cream/20 hover:text-cream/40 text-xs flex items-center gap-1 transition-colors">
              {showPin ? <EyeOff size={12} /> : <Eye size={12} />}
              {showPin ? 'إخفاء' : 'إظهار'}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/15 flex items-center gap-2">
              <AlertTriangle size={14} className="text-red-400 flex-shrink-0" />
              <span className="text-red-400 text-xs">{error}</span>
            </div>
          )}

          {/* Lockout */}
          {isLockedOut && (
            <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/15 text-center">
              <AlertTriangle size={20} className="text-red-400 mx-auto mb-2" />
              <p className="text-red-400 text-sm font-medium">تم قفل الحساب</p>
              <p className="text-cream/30 text-xs mt-1">انتظر {formatTime(lockoutRemaining)} للمحاولة مرة أخرى</p>
            </div>
          )}

          {/* Login button */}
          <button
            onClick={handleLogin}
            disabled={pin.length !== 6 || isLockedOut || loading}
            className={`w-full mt-5 py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
              pin.length === 6 && !isLockedOut
                ? 'bg-gradient-to-l from-gold to-gold-dark text-dark shadow-lg shadow-gold/10 hover:from-gold-light hover:to-gold'
                : 'bg-cream/5 text-cream/15 cursor-not-allowed'
            }`}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-dark/20 border-t-dark rounded-full animate-spin" />
            ) : (
              <>
                <KeyRound size={16} />
                فتح لوحة التحكم
              </>
            )}
          </button>

          {/* Recovery hint */}
          {getRecoveryHint() && (
            <div className="mt-5 pt-4 border-t border-gold/5 text-center">
              <p className="text-cream/15 text-[10px] flex items-center justify-center gap-1">
                <Mail size={10} />
                للإستعادة: {getRecoveryHint()}
              </p>
            </div>
          )}
        </div>

        {/* Number pad for mobile */}
        <div className="mt-6 grid grid-cols-3 gap-2 max-w-[280px] mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, null, 0, 'del'].map((key, i) => (
            <button
              key={i}
              onClick={() => {
                if (isLockedOut) return;
                if (key === null) return;
                if (key === 'del') { setPin(prev => prev.slice(0, -1)); setError(''); return; }
                if (pin.length < 6) {
                  const newPin = pin + key;
                  setPin(newPin);
                  setError('');
                }
              }}
              disabled={isLockedOut}
              className={`h-14 rounded-xl text-xl font-bold transition-all ${
                key === null ? 'invisible' :
                key === 'del' ? 'bg-cream/5 text-cream/30 hover:bg-cream/10' :
                'bg-[#0d0d25] border border-gold/10 text-cream/70 hover:bg-gold/10 hover:text-gold hover:border-gold/20'
              }`}
            >
              {key === 'del' ? '⌫' : key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
