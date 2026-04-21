import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Александра М.',
    role: 'Предпринимательница, Москва',
    text: 'Я была в 40+ странах, думала, что меня уже ничем не удивить. Африка с Олегом — это другая планета. Когда на пятый день лев прошёл в метре от нашего джипа, я буквально перестала дышать. Организация на 1000% — ни один момент не был упущен.',
    rating: 5,
    img: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    trip: 'Кения & Танзания, 2024',
  },
  {
    name: 'Дмитрий К.',
    role: 'Управляющий партнёр, Санкт-Петербург',
    text: 'Летел с женой на 20-летие свадьбы. Мы не хотели стандартного ресорта — хотели событие. Получили событие на всю жизнь. Полёт на шаре на рассвете над Масай-Мара... Жена до сих пор вспоминает каждую неделю.',
    rating: 5,
    img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    trip: 'Масай-Мара & Серенгети, 2024',
  },
  {
    name: 'Елена Р.',
    role: 'Фотограф-натуралист, Екатеринбург',
    text: 'Я ездила туда как профессиональный фотограф. Ожидала хорошей логистики — получила нечто большее. Олег знал, где будет свет за 20 минут до рассвета. Мы были на месте раньше всех. Несколько кадров уже опубликованы в National Geographic Россия.',
    rating: 5,
    img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    trip: 'Серенгети & Нгоронгоро, 2025',
  },
  {
    name: 'Михаил Т.',
    role: 'IT-директор, Новосибирск',
    text: 'Поехал один, немного переживал насчёт группы. Оказалось — восемь самых интересных людей, которых я встречал за год. Теперь мы друзья. Сафари — это не просто животные, это терапия для урбанизированного мозга.',
    rating: 5,
    img: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
    trip: 'Кения & Танзания, 2025',
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-stone-950 py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-400 text-xs uppercase tracking-[0.2em] font-medium">Отзывы</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Они уже вернулись. Они уже скучают.
          </h2>
          <p className="text-stone-400 text-lg max-w-xl mx-auto">
            Слова людей, которые прошли этот путь до вас
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="bg-stone-900 border border-stone-800 hover:border-stone-700 rounded-2xl p-7 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-5">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="text-amber-400 fill-amber-400" size={16} />
                ))}
              </div>
              <p className="text-stone-300 leading-relaxed text-base mb-6 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={r.img}
                  alt={r.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-white font-semibold">{r.name}</div>
                  <div className="text-stone-500 text-sm">{r.role}</div>
                </div>
                <div className="ml-auto text-right">
                  <div className="text-amber-500/70 text-xs">{r.trip}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#apply"
            className="inline-flex items-center justify-center border border-amber-500/40 hover:border-amber-500 text-amber-400 hover:text-amber-300 font-semibold px-8 py-4 rounded-full transition-all duration-300"
          >
            Хочу такой же опыт
          </a>
        </div>
      </div>
    </section>
  );
}
