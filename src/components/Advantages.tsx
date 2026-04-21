import { Shield, Users, Star, Map, Camera, Clock } from 'lucide-react';

const usps = [
  {
    icon: Star,
    title: 'Авторский маршрут',
    desc: 'Не копия стандартного тура. Каждый элемент маршрута проверен лично — от лагерей до точек наблюдения за животными в правильное время суток.',
  },
  {
    icon: Users,
    title: 'Максимум 8 человек',
    desc: 'Маленькая группа — это ключ к настоящим впечатлениям. Ваш гид знает каждого участника по имени. Дикие животные не слышат вас.',
  },
  {
    icon: Shield,
    title: 'Полная безопасность',
    desc: 'Лицензированные гиды с 15+ летним опытом. Медицинская страховка, спутниковая связь в буше, прямые контакты с рейнджерами заповедников.',
  },
  {
    icon: Map,
    title: 'Закрытые локации',
    desc: 'Частные консессии внутри заповедников, куда нет доступа у массового туризма. Вы увидите Африку такой, какой её видят BBC-документалисты.',
  },
  {
    icon: Camera,
    title: 'Фото-сопровождение',
    desc: 'Профессиональный фотограф в группе. Обучение съёмке дикой природы. Правильные позиции, правильное освещение — домой с кадрами на обложку.',
  },
  {
    icon: Clock,
    title: 'Всё включено — без сюрпризов',
    desc: 'Вы получаете фиксированную цену без скрытых доплат. Мы берём на себя логистику, бронирования и коммуникацию с локальными партнёрами.',
  },
];

export default function Advantages() {
  return (
    <section id="advantages" className="bg-stone-900 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Почему мы</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Разница, которую вы почувствуете
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Не рекламные слова — конкретные решения, проверенные сотнями клиентов
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp) => {
            const Icon = usp.icon;
            return (
              <div
                key={usp.title}
                className="group bg-stone-800/50 hover:bg-stone-800 border border-stone-700/50 hover:border-amber-500/30 rounded-2xl p-7 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition-colors">
                  <Icon className="text-amber-400" size={24} />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{usp.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{usp.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Trust numbers */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            ['12+', 'лет ведём\nафриканские туры'],
            ['340+', 'участников\nпрошли с нами'],
            ['100%', 'клиентов\nрекомендуют нас'],
            ['4.98 / 5', 'средний рейтинг\nна TripAdvisor'],
          ].map(([num, label]) => (
            <div
              key={num}
              className="text-center bg-stone-800/40 rounded-2xl p-6 border border-stone-700/40"
            >
              <div className="text-3xl font-bold text-amber-400 mb-2">{num}</div>
              <div className="text-stone-400 text-sm whitespace-pre-line leading-snug">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
