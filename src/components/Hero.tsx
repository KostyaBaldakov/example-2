import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import LeadModal from './LeadModal';

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1170986/pexels-photo-1170986.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Africa savanna"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/40 to-stone-950/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-24 pb-32">
        <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          Осталось 4 места из 8 · Февраль 2026
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-[1.08] mb-6">
          Кения & Танзания:
          <br />
          <span className="text-amber-400">Великая миграция</span>
          <br />
          <span className="text-stone-200">из первых рядов</span>
        </h1>

        <p className="text-stone-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          14-дневная авторская экспедиция по дикой Африке. Частные лагеря,
          личный проводник-натуралист, утренние и ночные сафари — и ни одного
          туристического автобуса рядом.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => setModalOpen(true)}
            className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-base px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.6)] active:scale-95"
          >
            Хочу попасть в экспедицию
          </button>
          <a
            href="#program"
            className="border border-stone-400/60 hover:border-amber-400 text-stone-200 hover:text-amber-400 font-medium text-base px-8 py-4 rounded-full transition-all duration-300"
          >
            Смотреть программу
          </a>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-4 sm:gap-8 max-w-xl mx-auto">
          {[
            ['14', 'дней в сердце\nАфрики'],
            ['8', 'мест\nв группе'],
            ['5★', 'размещение\nи питание'],
          ].map(([num, label]) => (
            <div key={num} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-amber-400">{num}</div>
              <div className="text-stone-400 text-xs sm:text-sm mt-1 whitespace-pre-line leading-snug">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#for-whom"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-400 animate-bounce hover:text-amber-400 transition-colors"
      >
        <ChevronDown size={32} />
      </a>

      {modalOpen && <LeadModal source="hero" onClose={() => setModalOpen(false)} />}
    </section>
  );
}
