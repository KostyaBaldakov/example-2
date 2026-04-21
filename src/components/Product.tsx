import { CheckCircle2 } from 'lucide-react';

const included = [
  'Перелёты Найроби ↔ Аруша внутри тура',
  'Размещение в премиальных лодж-лагерях (5★)',
  'Все питание (завтрак, обед, ужин)',
  'Ежедневные сафари-выезды утром и вечером',
  'Личный проводник-натуралист (EN/RU)',
  'Трансферы и пикапы в аэропорту',
  'Входные билеты в национальные парки',
  'Горячие воздушные шары (Masai Mara)',
  'Встреча с масаями и культурная программа',
  'Мастер-класс по фотосъёмке дикой природы',
];

const images = [
  {
    src: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Слон в саванне',
  },
  {
    src: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Лев на закате',
  },
  {
    src: 'https://images.pexels.com/photos/760971/pexels-photo-760971.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Лагерь в буше',
  },
];

export default function Product() {
  return (
    <section id="product" className="bg-stone-900 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Продукт</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight">
              14 дней. Кения и Танзания. Без компромиссов.
            </h2>
            <p className="text-stone-300 text-lg leading-relaxed mb-8">
              Авторский маршрут по главным сафари-точкам Восточной Африки: Масай-Мара,
              Серенгети, Нгоронгоро и Амбосели. Никаких групповых автобусов — только
              открытые джипы, частные лагеря и полное погружение в дикую природу.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {[
                { label: 'Формат', value: 'Малая группа, 8 чел.' },
                { label: 'Длительность', value: '14 дней / 13 ночей' },
                { label: 'Даты', value: '7–20 февраля 2026' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-stone-800 rounded-xl p-4">
                  <div className="text-stone-500 text-xs uppercase tracking-wider mb-1">{label}</div>
                  <div className="text-white font-semibold">{value}</div>
                </div>
              ))}
            </div>

            <h3 className="text-white font-semibold text-lg mb-4">Что входит в стоимость:</h3>
            <ul className="grid sm:grid-cols-2 gap-2.5">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="text-amber-400 shrink-0 mt-0.5" size={17} />
                  <span className="text-stone-300 text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Images mosaic */}
          <div className="grid grid-cols-2 gap-3 h-[480px]">
            <div className="row-span-2 rounded-2xl overflow-hidden">
              <img
                src={images[0].src}
                alt={images[0].alt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {images.slice(1).map((img) => (
              <div key={img.alt} className="rounded-2xl overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
