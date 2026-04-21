import { useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import LeadModal from './LeadModal';

const included = [
  'Авиаперелёты внутри тура (Найроби ↔ Аруша)',
  'Размещение в lodge и tented camp (5★)',
  'Полный пансион (завтрак, обед, ужин)',
  'Ежедневные сафари-выезды (утро + вечер)',
  'Полёт на воздушном шаре + шампанский завтрак',
  'Проводник-натуралист (RU/EN) на всё время',
  'Все входные билеты в заповедники',
  'Трансферы и встреча в аэропортах',
  'Медицинская страховка (включая эвакуацию)',
  'Фото-мастер-класс с профессионалом',
  'Визит в деревню масаев',
  'Вся координация и логистика',
];

const notIncluded = [
  'Международные авиабилеты (до Найроби и обратно)',
  'Личные расходы и сувениры',
  'Алкоголь сверх стандартных напитков',
  'Чаевые для местного персонала',
];

export default function Pricing() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="pricing" className="bg-stone-950 py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Инвестиция</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Стоимость участия
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Прозрачное ценообразование — всё, что нужно, уже внутри
          </p>
        </div>

        <div className="bg-gradient-to-br from-stone-900 to-stone-900/80 border border-stone-700 rounded-3xl overflow-hidden">
          {/* Top */}
          <div className="bg-gradient-to-r from-amber-500/10 to-stone-900 p-8 sm:p-10 border-b border-stone-700">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 justify-between">
              <div>
                <div className="text-stone-400 text-sm mb-1">Кения & Танзания · 14 дней</div>
                <div className="text-white text-4xl sm:text-5xl font-bold">
                  $6 900
                  <span className="text-stone-400 text-xl font-normal"> / человек</span>
                </div>
                <div className="text-stone-500 text-sm mt-1">при размещении на двоих — скидка 10%</div>
              </div>
              <div className="flex flex-col gap-2 sm:text-right">
                <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-xs px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  Осталось 4 места из 8
                </div>
                <div className="text-stone-400 text-xs">Депозит для брони: $1 000</div>
              </div>
            </div>
          </div>

          {/* Included / not included */}
          <div className="grid sm:grid-cols-2 gap-8 p-8 sm:p-10">
            <div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-emerald-400" size={18} />
                Включено
              </h3>
              <ul className="flex flex-col gap-2.5">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={15} />
                    <span className="text-stone-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <XCircle className="text-stone-500" size={18} />
                Не включено
              </h3>
              <ul className="flex flex-col gap-2.5">
                {notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <XCircle className="text-stone-600 shrink-0 mt-0.5" size={15} />
                    <span className="text-stone-500 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 bg-amber-500/10 border border-amber-500/20 rounded-xl p-5">
                <div className="text-amber-400 font-semibold text-sm mb-1">Рассрочка без %</div>
                <p className="text-stone-400 text-sm leading-relaxed">
                  Оплата в 2 этапа: депозит $1 000 при бронировании,
                  остаток — за 30 дней до старта.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="px-8 pb-10 sm:px-10 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setModalOpen(true)}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
            >
              Забронировать место
            </button>
            <a
              href="#faq"
              className="flex-1 border border-stone-600 hover:border-stone-400 text-stone-300 hover:text-white font-medium py-4 rounded-full transition-all text-center"
            >
              Есть вопросы? FAQ
            </a>
          </div>
        </div>
      </div>

      {modalOpen && <LeadModal source="pricing" onClose={() => setModalOpen(false)} />}
    </section>
  );
}
