import { useState, useEffect } from 'react';
import LeadModal from './LeadModal';

export default function StickyButton() {
  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed bottom-6 right-4 sm:right-6 z-40 transition-all duration-500 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
      >
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-full shadow-2xl shadow-amber-500/30 transition-all duration-300 hover:shadow-amber-500/50 hover:scale-105 active:scale-95"
        >
          <span className="w-2 h-2 rounded-full bg-stone-950 animate-pulse" />
          Оставить заявку
        </button>
      </div>

      {modalOpen && <LeadModal source="sticky" onClose={() => setModalOpen(false)} />}
    </>
  );
}
