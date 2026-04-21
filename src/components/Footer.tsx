export default function Footer() {
  return (
    <footer className="bg-stone-950 border-t border-stone-800 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-amber-400 font-bold text-lg tracking-widest uppercase">
          Safari<span className="text-stone-400">Expedition</span>
        </div>
        <p className="text-stone-600 text-sm text-center">
          © 2025 SafariExpedition · Авторские туры в Африку · Кения · Танзания
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-stone-600 hover:text-stone-400 text-sm transition-colors">
            Конфиденциальность
          </a>
          <a href="#apply" className="text-stone-600 hover:text-amber-400 text-sm transition-colors">
            Контакты
          </a>
        </div>
      </div>
    </footer>
  );
}
