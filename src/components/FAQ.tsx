import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Нужен ли опыт путешествий по Африке?',
    a: 'Нет. Мы принимаем участников с любым опытом. Наш гид проведёт подробный инструктаж до и во время поездки. Всё, что нужно — желание и открытость к новому.',
  },
  {
    q: 'Насколько безопасна поездка?',
    a: 'Безопасность — наш приоритет №1. Все маршруты проходят через лицензированные заповедники с рейнджерами. Мы страхуем каждого участника, включая медицинскую эвакуацию. За 12 лет — ни одного серьёзного инцидента.',
  },
  {
    q: 'Какая физическая подготовка нужна?',
    a: 'Никакой специальной. Сафари проходит в джипах. Пешие прогулки короткие и необязательные. Единственное требование — комфортно чувствовать себя в жару и быть готовым к ранним подъёмам (5–6 утра).',
  },
  {
    q: 'Что с питанием? Есть ли вегетарианские опции?',
    a: 'Да, абсолютно. Мы уточняем пищевые предпочтения каждого участника заранее. Все лагеря готовят с учётом диет, аллергий и предпочтений. Еда в Африке — это отдельное удовольствие.',
  },
  {
    q: 'Можно ли поехать одному, не в паре?',
    a: 'Конечно. Примерно треть наших участников приезжают соло. Группа маленькая, атмосфера тёплая — одиночные путешественники нередко уезжают с новыми близкими друзьями.',
  },
  {
    q: 'Когда нужно бронировать?',
    a: 'Мы рекомендуем бронировать за 3–4 месяца. На ближайший тур (февраль 2026) осталось 4 места. Депозит $1 000 фиксирует ваше место. Остаток — за 30 дней до старта.',
  },
  {
    q: 'Что делать, если я не смогу полететь?',
    a: 'Мы настоятельно рекомендуем оформить туристическую страховку с покрытием отмены поездки. Депозит невозвратный, однако место можно передать другому человеку без штрафа за 30+ дней до старта.',
  },
  {
    q: 'Какие прививки нужны?',
    a: 'Обязательная — от жёлтой лихорадки (для въезда в Кению и Танзанию). Рекомендуем: гепатит А и Б, малярийная профилактика. Подробный медицинский гайд мы отправляем после бронирования.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-stone-900 py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Вопросы</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Часто задают
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-xl transition-all duration-300 ${
                open === i ? 'border-amber-500/40 bg-stone-800' : 'border-stone-700/60 bg-stone-800/30'
              }`}
            >
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={`font-medium transition-colors ${open === i ? 'text-amber-400' : 'text-white'}`}>
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus className="shrink-0 text-amber-400" size={18} />
                ) : (
                  <Plus className="shrink-0 text-stone-400" size={18} />
                )}
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-stone-300 text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-stone-500 text-sm">
            Остались вопросы?{' '}
            <a href="#apply" className="text-amber-400 hover:text-amber-300 underline underline-offset-4">
              Напишите нам
            </a>{' '}
            — ответим в течение часа.
          </p>
        </div>
      </div>
    </section>
  );
}
