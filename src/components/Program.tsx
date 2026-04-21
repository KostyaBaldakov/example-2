import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const days = [
  {
    days: 'День 1–2',
    location: 'Найроби → Масай-Мара',
    title: 'Прилёт. Первый выдох Африки',
    description:
      'Трансфер в лагерь на берегу реки Мара. Вечерний сафари-выезд — встреча с закатом и первыми обитателями саванны. Ужин у костра под звёздным небом.',
    highlight: 'Первый закат в Африке',
    img: 'https://images.pexels.com/photos/1619030/pexels-photo-1619030.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    days: 'День 3–5',
    location: 'Масай-Мара, Кения',
    title: 'В эпицентре великой миграции',
    description:
      'Три полных дня в Масай-Мара. Утренние и вечерние выезды на открытых джипах. Наблюдаем переправу гну через реку Мара — одно из главных природных событий планеты.',
    highlight: 'Переправа гну — событие масштаба BBC',
    img: 'https://images.pexels.com/photos/36577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    days: 'День 6',
    location: 'Масай-Мара',
    title: 'Рассвет на воздушном шаре',
    description:
      'Полёт на воздушном шаре на рассвете над саванной с высоты птичьего полёта. Завтрак в буше — шампанское прямо в поле среди жирафов.',
    highlight: 'Шампанский завтрак в саванне',
    img: 'https://images.pexels.com/photos/2739664/pexels-photo-2739664.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    days: 'День 7–8',
    location: 'Амбосели, Кения',
    title: 'Слоны на фоне Килиманджаро',
    description:
      'Амбосели — место, где сотни слонов пасутся на фоне вечного снега Килиманджаро. Лучшее место Африки для съёмки слонов. Посещение деревни масаев.',
    highlight: 'Лучший вид на Килиманджаро',
    img: 'https://images.pexels.com/photos/247502/pexels-photo-247502.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    days: 'День 9–10',
    location: 'Нгоронгоро, Танзания',
    title: 'Кратер — живой заповедник',
    description:
      'Спускаемся в кальдеру потухшего вулкана — один из самых плотных биотопов Африки. Здесь можно встретить всю «Большую пятёрку» за один день, включая чёрного носорога.',
    highlight: 'Шанс увидеть Большую пятёрку за день',
    img: 'https://images.pexels.com/photos/39571/leopard-wildcat-big-cat-botswana-39571.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    days: 'День 11–13',
    location: 'Серенгети, Танзания',
    title: 'Бесконечные равнины Серенгети',
    description:
      'Три дня в самом известном заповеднике мира. Ночные сафари с прожекторами — охота львов при свете луны. Уединённый лагерь без других туристов вокруг.',
    highlight: 'Ночное сафари — охота при луне',
    img: 'https://images.pexels.com/photos/631317/pexels-photo-631317.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    days: 'День 14',
    location: 'Аруша → Вылет',
    title: 'Последнее утро. Обратный отсчёт',
    description:
      'Утренний чай с видом на рассвет. Трансфер в Аруша. Финальный сбор группы — обмен впечатлениями и фотографиями. Вылет с ощущением, что жизнь изменилась.',
    highlight: 'Африка уже внутри вас',
    img: 'https://images.pexels.com/photos/760971/pexels-photo-760971.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Program() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="program" className="bg-stone-950 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Маршрут</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Программа по дням
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            14 дней, выстроенных так, чтобы каждый следующий день был лучше предыдущего
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {days.map((day, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                active === i
                  ? 'border-amber-500/60 bg-stone-900'
                  : 'border-stone-800 bg-stone-900/40 hover:border-stone-700'
              }`}
            >
              <button
                className="w-full flex items-center gap-4 p-5 sm:p-6 text-left"
                onClick={() => setActive(active === i ? null : i)}
              >
                <span className="text-amber-500 font-bold text-sm w-20 shrink-0">{day.days}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-stone-400 text-xs mb-0.5">{day.location}</div>
                  <div className="text-white font-semibold text-base truncate">{day.title}</div>
                </div>
                <ChevronDown
                  className={`shrink-0 text-stone-400 transition-transform duration-300 ${active === i ? 'rotate-180' : ''}`}
                  size={20}
                />
              </button>

              {active === i && (
                <div className="px-5 pb-6 sm:px-6 flex flex-col sm:flex-row gap-6">
                  <div className="sm:w-52 shrink-0 rounded-xl overflow-hidden h-40 sm:h-36">
                    <img
                      src={day.img}
                      alt={day.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-stone-300 leading-relaxed mb-3">{day.description}</p>
                    <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs px-3 py-1.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      {day.highlight}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#apply"
            className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
          >
            Хочу эту программу
          </a>
        </div>
      </div>
    </section>
  );
}
