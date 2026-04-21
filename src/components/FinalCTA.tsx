import { useState } from 'react';
import { Loader2, CheckCircle, ArrowRight } from 'lucide-react';
import { submitLead } from '../lib/supabase';

export default function FinalCTA() {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitLead({ ...form, source: 'final_cta' });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="apply"
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1619030/pexels-photo-1619030.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Africa sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/85" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Offer recap */}
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Осталось 4 места · Февраль 2026
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ваша Африка
              <br />
              <span className="text-amber-400">ждёт вас</span>
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed mb-8">
              14 дней. Кения и Танзания. Великая миграция, Килиманджаро, Серенгети.
              Маленькая группа. Личный проводник. Опыт, который невозможно купить в турагентстве.
            </p>

            <div className="flex flex-col gap-3">
              {[
                'Отвечаем в течение 24 часов',
                'Место фиксируется депозитом $1 000',
                'Рассрочка без процентов',
                'Полный гайд по подготовке сразу после брони',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <ArrowRight className="text-amber-400 shrink-0" size={16} />
                  <span className="text-stone-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-stone-900/90 backdrop-blur border border-stone-700 rounded-2xl p-8">
            {status === 'success' ? (
              <div className="text-center py-8">
                <CheckCircle className="text-emerald-400 mx-auto mb-4" size={56} />
                <h3 className="text-white text-2xl font-bold mb-2">Отлично, заявка принята!</h3>
                <p className="text-stone-400 leading-relaxed">
                  Мы получили вашу заявку и свяжемся в течение 24 часов. Проверьте телефон — ждём вас в экспедиции!
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-white text-2xl font-bold mb-2">Оставить заявку</h3>
                <p className="text-stone-400 text-sm mb-6">
                  Заполните форму — мы расскажем все детали и ответим на вопросы
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="text-stone-300 text-sm mb-1.5 block">Ваше имя *</label>
                    <input
                      required
                      type="text"
                      placeholder="Иван Иванов"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-600 focus:border-amber-500 text-white placeholder-stone-500 rounded-xl px-4 py-3 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-stone-300 text-sm mb-1.5 block">Телефон / WhatsApp *</label>
                    <input
                      required
                      type="text"
                      placeholder="+7 999 000 00 00"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-600 focus:border-amber-500 text-white placeholder-stone-500 rounded-xl px-4 py-3 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-stone-300 text-sm mb-1.5 block">Email</label>
                    <input
                      type="email"
                      placeholder="ivan@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-stone-800 border border-stone-600 focus:border-amber-500 text-white placeholder-stone-500 rounded-xl px-4 py-3 outline-none transition-colors"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-400 text-sm">Ошибка отправки. Попробуйте ещё раз.</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="mt-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-stone-950 font-bold py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] flex items-center justify-center gap-2"
                  >
                    {status === 'loading' ? (
                      <><Loader2 className="animate-spin" size={18} /> Отправляем...</>
                    ) : (
                      'Хочу в экспедицию'
                    )}
                  </button>

                  <p className="text-stone-500 text-xs text-center">
                    Нажимая кнопку, вы соглашаетесь с{' '}
                    <span className="underline cursor-pointer">политикой конфиденциальности</span>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
