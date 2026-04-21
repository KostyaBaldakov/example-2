import { Heart, Briefcase, Camera, Users, Compass } from 'lucide-react';

const segments = [
  {
    icon: Briefcase,
    title: 'Бизнес и топ-менеджмент',
    pain: 'Стресс, выгорание, нет времени на себя',
    desire: 'Полная перезагрузка без компромиссов с уровнем сервиса',
    color: 'amber',
  },
  {
    icon: Heart,
    title: 'Пары и honeymoon',
    pain: 'Хочется что-то по-настоящему незабываемое, а не очередной курорт',
    desire: 'Уникальные эмоции вдвоём, которые останутся на всю жизнь',
    color: 'rose',
  },
  {
    icon: Camera,
    title: 'Фотографы и творческие',
    pain: 'Масс-туризм убивает магию и уникальные кадры',
    desire: 'Доступ к локациям и световым условиям, о которых только мечтают',
    color: 'emerald',
  },
  {
    icon: Compass,
    title: 'Опытные путешественники',
    pain: 'Уже видели многое — хочется глубины, а не поверхностного тура',
    desire: 'Экспедиция с профессионалом, который знает Африку изнутри',
    color: 'sky',
  },
  {
    icon: Users,
    title: 'Семьи с детьми от 12 лет',
    pain: 'Сложно найти приключение, безопасное и насыщенное одновременно',
    desire: 'Опыт, который сформирует мировоззрение ребёнка навсегда',
    color: 'orange',
  },
];

const colorMap: Record<string, string> = {
  amber: 'border-amber-500/30 hover:border-amber-500/70 bg-amber-500/5',
  rose: 'border-rose-500/30 hover:border-rose-500/70 bg-rose-500/5',
  emerald: 'border-emerald-500/30 hover:border-emerald-500/70 bg-emerald-500/5',
  sky: 'border-sky-500/30 hover:border-sky-500/70 bg-sky-500/5',
  orange: 'border-orange-500/30 hover:border-orange-500/70 bg-orange-500/5',
};

const iconColorMap: Record<string, string> = {
  amber: 'text-amber-400',
  rose: 'text-rose-400',
  emerald: 'text-emerald-400',
  sky: 'text-sky-400',
  orange: 'text-orange-400',
};

export default function ForWhom() {
  return (
    <section id="for-whom" className="bg-stone-950 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Аудитория</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Это путешествие — для вас?
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Мы работаем с небольшими группами. Каждый участник — осознанный выбор.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {segments.map((seg) => {
            const Icon = seg.icon;
            return (
              <div
                key={seg.title}
                className={`border rounded-2xl p-7 transition-all duration-300 cursor-default ${colorMap[seg.color]}`}
              >
                <Icon className={`mb-4 ${iconColorMap[seg.color]}`} size={32} />
                <h3 className="text-white font-semibold text-lg mb-3">{seg.title}</h3>
                <div className="flex flex-col gap-2">
                  <div className="flex items-start gap-2">
                    <span className="text-stone-500 text-xs uppercase tracking-wider mt-0.5 shrink-0">Боль</span>
                    <p className="text-stone-400 text-sm leading-relaxed">{seg.pain}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className={`text-xs uppercase tracking-wider mt-0.5 shrink-0 ${iconColorMap[seg.color]}`}>Мечта</span>
                    <p className="text-stone-200 text-sm leading-relaxed">{seg.desire}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Highlight card */}
          <div className="border border-amber-500/40 rounded-2xl p-7 bg-gradient-to-br from-amber-500/10 to-stone-900 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-3">8</div>
              <h3 className="text-white font-semibold text-lg mb-2">Только 8 мест в группе</h3>
              <p className="text-stone-400 text-sm leading-relaxed">
                Маленькая группа — это не маркетинг. Это условие, при котором
                гид действительно успевает с каждым. И дикие животные не пугаются шума толпы.
              </p>
            </div>
            <a
              href="#apply"
              className="mt-6 inline-flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold py-3 rounded-full transition-all"
            >
              Проверить наличие места
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
