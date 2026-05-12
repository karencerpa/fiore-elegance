import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";

const links = [
  { href: "#colecciones", label: "Colecciones" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#sobre", label: "Sobre Fiore" },
  { href: "#visitanos", label: "Visítanos" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/90 backdrop-blur-md py-3 border-b border-border/60"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-serif text-3xl tracking-tight text-noir">Fiore</span>
          <span className="text-[10px] tracking-luxe text-muted-foreground mt-1 uppercase">
            Murcia
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-12">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-luxe uppercase text-noir/80 hover:text-gold transition-colors duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:+34968222692"
          className="hidden lg:inline-flex items-center gap-2 text-xs tracking-luxe uppercase text-noir hover:text-gold transition-colors"
        >
          <Phone className="w-3.5 h-3.5" />
          968 22 26 92
        </a>

        <button
          aria-label="Menú"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-noir"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ivory border-t border-border mt-3">
          <div className="flex flex-col px-6 py-6 gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-xs tracking-luxe uppercase text-noir/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+34968222692"
              className="text-xs tracking-luxe uppercase text-gold inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" /> 968 22 26 92
            </a>
          </div>
        </div>
      )}
    </header>
  );
}