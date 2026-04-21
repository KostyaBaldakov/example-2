import { Award, Globe, BookOpen, Camera } from 'lucide-react';

const achievements = [
  { icon: Globe, text: '12 лет ведёт экспедиции в Африку' },
  { icon: Award, text: 'Лицензированный гид KATO и TATO (Кения, Танзания)' },
  { icon: Camera, text: 'Фотограф, работавший с BBC Wildlife' },
  { icon: BookOpen, text: 'Автор книги «Африка без купюр»' },
];

export default function Author() {
  return (
    <section id="about" className="bg-stone-900 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo side */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <img
                src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="Олег Матвеев — автор тура"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 sm:left-10 bg-stone-950/90 backdrop-blur border border-amber-500/30 rounded-xl p-4">
              <div className="text-2xl font-bold text-amber-400">340+</div>
              <div className="text-stone-300 text-sm">участников экспедиций</div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Ваш проводник</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2">
              Олег Матвеев
            </h2>
            <p className="text-amber-400/80 text-lg mb-6">
              Натуралист. Гид. Влюблённый в Африку.
            </p>

            <p className="text-stone-300 leading-relaxed mb-4">
              Первый раз я приехал в Африку в 2011 году и понял: это не просто
              путешествие, это другой способ мыслить. За 12 лет я провёл
              на континенте более 700 дней. Я знаю, в какой час в Серенгети
              появляются гепарды. Я знаю, как разговаривать с масаями так,
              чтобы они открыли двери в настоящую жизнь.
            </p>
            <p className="text-stone-300 leading-relaxed mb-8">
              Мои туры — это не «поехать посмотреть на слонов». Это погружение,
              после которого Африка остаётся у вас внутри. Навсегда.
            </p>

            <ul className="flex flex-col gap-4 mb-8">
              {achievements.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                    <Icon className="text-amber-400" size={18} />
                  </div>
                  <span className="text-stone-300 text-sm">{text}</span>
                </li>
              ))}
            </ul>

            <blockquote className="border-l-2 border-amber-500 pl-5 italic text-stone-400">
              «Я не продаю туры. Я делюсь Африкой, которую люблю. Просто
              иногда беру с собой других людей.»
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
