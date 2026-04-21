import { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { submitLead } from '../lib/supabase';

interface Props {
  source: string;
  onClose: () => void;
}

export default function LeadModal({ source, onClose }: Props) {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitLead({ ...form, source });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-stone-900 border border-stone-700 rounded-2xl w-full max-w-md p-8 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-100 transition-colors"
        >
          <X size={22} />
        </button>

        {status === 'success' ? (
          <div className="text-center py-8">
            <CheckCircle className="text-emerald-400 mx-auto mb-4" size={56} />
            <h3 className="text-white text-2xl font-bold mb-2">Заявка принята!</h3>
            <p className="text-stone-400">Свяжемся с вами в течение 24 часов, чтобы рассказать все детали.</p>
            <button
              onClick={onClose}
              className="mt-6 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3 rounded-full transition-all"
            >
              Закрыть
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-white text-2xl font-bold mb-1">Забронировать место</h3>
            <p className="text-stone-400 text-sm mb-6">Осталось 4 места. Оставьте заявку — мы свяжемся в течение суток.</p>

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
                <label className="text-stone-300 text-sm mb-1.5 block">Телефон или WhatsApp *</label>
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
                <p className="text-red-400 text-sm">Что-то пошло не так. Попробуйте ещё раз.</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-stone-950 font-bold py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <><Loader2 className="animate-spin" size={18} /> Отправляем...</>
                ) : (
                  'Хочу попасть в экспедицию'
                )}
              </button>

              <p className="text-stone-500 text-xs text-center">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
