import { Phone, MapPin } from "lucide-react";

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function MobileCallBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-noir text-ivory border-t border-gold/30">
      <div className="grid grid-cols-3 divide-x divide-ivory/10">
        <a
          href="tel:+34968222692"
          className="flex flex-col items-center py-3 gap-1 active:bg-ivory/10"
        >
          <Phone className="w-4 h-4 text-gold" />
          <span className="text-[10px] tracking-luxe uppercase">Llamar</span>
        </a>
        <a
          href="https://maps.google.com/?q=C.+Jaboner%C3%ADas+3,+30001+Murcia"
          target="_blank" rel="noopener"
          className="flex flex-col items-center py-3 gap-1 active:bg-ivory/10"
        >
          <MapPin className="w-4 h-4 text-gold" />
          <span className="text-[10px] tracking-luxe uppercase">Cómo llegar</span>
        </a>
        <a
          href="https://instagram.com/fiore.murcia"
          target="_blank" rel="noopener"
          className="flex flex-col items-center py-3 gap-1 active:bg-ivory/10"
        >
          <InstagramIcon className="w-4 h-4 text-gold" />
          <span className="text-[10px] tracking-luxe uppercase">Instagram</span>
        </a>
      </div>
    </div>
  );
}