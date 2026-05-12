import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Scissors,
  Heart,
  Gem,
  Crown,
  ArrowRight,
  Star,
  Quote,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { MobileCallBar } from "@/components/site/MobileCallBar";
import { Reveal } from "@/components/site/Reveal";
import hero from "@/assets/hero.jpg";
import boutiqueImg from "@/assets/boutique.jpg";
import lookbook1 from "@/assets/lookbook1.jpg";
import catFiesta from "@/assets/cat-fiesta.jpg";
import catCeremonia from "@/assets/cat-ceremonia.jpg";
import catNovia from "@/assets/cat-novia.jpg";
import catMadrina from "@/assets/cat-madrina.jpg";
import catComplementos from "@/assets/cat-complementos.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fiore Murcia · Vestidos de Fiesta, Ceremonia y Novia" },
      {
        name: "description",
        content:
          "Boutique en el centro de Murcia especializada en vestidos de fiesta, ceremonia, novia, madrina y complementos. Asesoramiento personalizado y trato exclusivo.",
      },
      {
        property: "og:title",
        content: "Fiore Murcia · Boutique de Vestidos de Fiesta y Ceremonia",
      },
      {
        property: "og:description",
        content: "Vestidos únicos para momentos inolvidables. C. Jabonerías, 3 — Murcia.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const collections = [
  { title: "Fiesta", img: catFiesta, desc: "Para brillar en cada celebración" },
  { title: "Ceremonia", img: catCeremonia, desc: "Elegancia para los momentos clave" },
  { title: "Novia", img: catNovia, desc: "El vestido del día más especial" },
  { title: "Madrina", img: catMadrina, desc: "Sofisticación con presencia única" },
  { title: "Complementos", img: catComplementos, desc: "Detalles que completan el look" },
];

const testimonials = [
  {
    name: "María L.",
    text: "Un trato exquisito y muchísima paciencia. Encontré el vestido perfecto para la boda de mi hijo. Volveré seguro.",
  },
  {
    name: "Carmen R.",
    text: "La asesora me ayudó a elegir entre varias opciones, todas preciosas. Profesionalidad y cariño en cada detalle.",
  },
  {
    name: "Lucía G.",
    text: "Vestidos únicos que no encuentras en otro sitio. La experiencia en la tienda es tan especial como el vestido.",
  },
];

function Index() {
  return (
    <div id="top" className="bg-ivory text-noir overflow-x-hidden">
      <Header />

      {/* HERO */}
      <section className="relative min-h-screen w-full text-ivory">
        <img
          src={hero}
          alt="Vestido de fiesta elegante en boutique Fiore Murcia"
          width={1440}
          height={1920}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-noir/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-noir/20 to-noir/40" />

        <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 pb-14 pt-28 text-center sm:px-10 lg:px-16 lg:pt-32">
          <div className="max-w-3xl mx-auto">
            <p className="fade-up text-[11px] tracking-wider-luxe uppercase text-gold mb-6">
              ◆ Boutique · Murcia · Desde el corazón de la ciudad
            </p>
            <h1 className="fade-up fade-up-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6 [text-shadow:0_2px_24px_rgba(0,0,0,0.55)]">
              Vestidos únicos para
              <br />
              <em className="italic text-gold/95 font-light">momentos inolvidables</em>
            </h1>
            <p className="fade-up fade-up-delay-2 text-base lg:text-lg text-ivory/90 max-w-xl mx-auto leading-relaxed mb-10 font-light [text-shadow:0_1px_16px_rgba(0,0,0,0.5)]">
              Boutique especializada en fiesta, ceremonia y novia en el centro de Murcia.
              Asesoramiento personal, vestidos exclusivos, atención que se recuerda.
            </p>
            <div className="fade-up fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#visitanos"
                className="group inline-flex items-center justify-center gap-3 bg-gold text-noir px-9 py-4 text-xs tracking-luxe uppercase hover:bg-ivory transition-all duration-500"
              >
                Visítanos
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+34968222692"
                className="inline-flex items-center justify-center gap-3 border border-ivory/60 text-ivory px-9 py-4 text-xs tracking-luxe uppercase hover:bg-ivory hover:text-noir transition-all duration-500"
              >
                <Phone className="w-4 h-4" /> Llamar ahora
              </a>
              <a
                href="https://instagram.com/fiore.murcia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-ivory/60 text-ivory px-9 py-4 text-xs tracking-luxe uppercase hover:bg-ivory hover:text-noir transition-all duration-500"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
                </svg>{" "}
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE / VALUES STRIP */}
      <section className="border-y border-border bg-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: Sparkles, label: "Asesoramiento personal" },
            { icon: Crown, label: "Marcas exclusivas" },
            { icon: Scissors, label: "Ajustes a medida" },
            { icon: Heart, label: "Trato cercano" },
          ].map((v, i) => (
            <Reveal key={v.label} delay={i * 80}>
              <div className="flex flex-col items-center gap-3">
                <v.icon className="w-5 h-5 text-gold" strokeWidth={1.2} />
                <span className="text-[11px] tracking-luxe uppercase text-noir/80">{v.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ASESORAMIENTO PERSONALIZADO */}
      <section className="py-28 lg:py-40 bg-ivory">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <p className="text-[11px] tracking-wider-luxe uppercase text-gold mb-6">
              — La esencia Fiore —
            </p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-tight max-w-3xl mx-auto">
              Asesoramiento <em className="italic text-gold/90 font-light">personalizado</em>, hecho
              a la medida de tu momento.
            </h2>
            <div className="gold-line h-px w-24 mx-auto my-10" />
            <p className="max-w-2xl mx-auto text-muted-foreground leading-relaxed text-lg font-light">
              Cada clienta llega con una historia, un evento, una emoción. Nuestro equipo te
              acompaña con calma y criterio para encontrar el vestido que cuente la tuya.
            </p>
          </Reveal>
        </div>
      </section>

      {/* COLECCIONES */}
      <section id="colecciones" className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
              <div>
                <p className="text-[11px] tracking-wider-luxe uppercase text-gold mb-4">
                  Colecciones
                </p>
                <h2 className="font-serif text-4xl lg:text-5xl max-w-xl leading-tight">
                  Una selección curada
                  <br />
                  para cada ocasión.
                </h2>
              </div>
              <p className="max-w-sm text-muted-foreground font-light">
                Vestidos y complementos elegidos pieza a pieza, pensados para mujeres que buscan
                distinguirse con elegancia.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {collections.map((c, i) => {
              const featured = i === 0;
              return (
                <Reveal
                  key={c.title}
                  delay={i * 100}
                  className={featured ? "md:col-span-2 lg:row-span-2" : ""}
                >
                  <a href="#visitanos" className="group block img-zoom relative bg-noir/5 h-full">
                    <div
                      className={`relative w-full ${featured ? "aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[640px]" : "aspect-[4/5]"}`}
                    >
                      <img
                        src={c.img}
                        alt={`Colección ${c.title} — Fiore Murcia`}
                        loading="lazy"
                        width={1024}
                        height={1280}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/10 to-transparent opacity-90 group-hover:opacity-100 transition" />
                      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8 text-ivory">
                        <p className="text-[10px] tracking-wider-luxe uppercase text-gold mb-2">
                          Colección
                        </p>
                        <h3 className="font-serif text-3xl lg:text-4xl mb-2">{c.title}</h3>
                        <p className="text-sm text-ivory/80 font-light mb-4 max-w-xs">{c.desc}</p>
                        <span className="inline-flex items-center gap-2 text-[11px] tracking-luxe uppercase border-b border-gold/60 pb-1 group-hover:border-ivory transition">
                          Descubrir <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROPUESTA DE VALOR */}
      <section className="py-28 lg:py-40 bg-noir text-ivory relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <Gem className="w-6 h-6 mx-auto text-gold mb-8" strokeWidth={1.2} />
            <p className="font-serif italic text-2xl lg:text-4xl leading-relaxed text-ivory/95">
              «En Fiore seleccionamos vestidos y complementos de marcas exclusivas para mujeres que
              buscan destacar en momentos especiales. Nuestro equipo te acompaña en todo el proceso
              para que encuentres el look perfecto.»
            </p>
            <div className="gold-line h-px w-20 mx-auto mt-10" />
            <p className="mt-6 text-[11px] tracking-wider-luxe uppercase text-gold">
              — El equipo Fiore
            </p>
          </Reveal>
        </div>
      </section>

      {/* EXPERIENCIA EN TIENDA */}
      <section id="experiencia" className="py-24 lg:py-32 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <Reveal>
            <div className="img-zoom aspect-[4/5] relative">
              <img
                src={boutiqueImg}
                alt="Interior de la boutique Fiore en el centro de Murcia"
                loading="lazy"
                width={1536}
                height={1024}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-[11px] tracking-wider-luxe uppercase text-gold mb-4">
              La experiencia
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl leading-tight mb-8">
              Una visita a Fiore
              <br />
              <em className="italic text-gold/90 font-light">no se olvida.</em>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg font-light mb-10">
              Te recibimos en nuestro espacio en el centro de Murcia. Sin prisas. Probarás vestidos
              seleccionados para ti, recibirás consejo honesto y dejaremos cada pieza ajustada a tu
              medida.
            </p>
            <ul className="space-y-5">
              {[
                {
                  icon: Sparkles,
                  t: "Prueba personalizada",
                  d: "Tiempo, calma y atención exclusiva.",
                },
                {
                  icon: Heart,
                  t: "Asesoramiento honesto",
                  d: "Te ayudamos a elegir lo que realmente te enamora.",
                },
                {
                  icon: Scissors,
                  t: "Ajustes a medida",
                  d: "Para que el vestido caiga perfecto el día clave.",
                },
              ].map((it) => (
                <li key={it.t} className="flex gap-5 items-start">
                  <span className="flex-shrink-0 w-10 h-10 border border-gold/50 flex items-center justify-center">
                    <it.icon className="w-4 h-4 text-gold" strokeWidth={1.3} />
                  </span>
                  <div>
                    <p className="font-serif text-xl">{it.t}</p>
                    <p className="text-sm text-muted-foreground font-light mt-1">{it.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* RESEÑAS */}
      <section className="py-24 lg:py-32 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-[11px] tracking-wider-luxe uppercase text-gold mb-4">
                Lo que dicen nuestras clientas
              </p>
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="flex">
                  {[1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" strokeWidth={0} />
                  ))}
                  <Star className="w-5 h-5 text-gold" strokeWidth={1} />
                </div>
                <span className="font-serif text-2xl">4,0</span>
              </div>
              <p className="text-sm text-muted-foreground">+140 reseñas de clientas en Murcia</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <article className="bg-ivory border border-border p-8 lg:p-10 h-full flex flex-col">
                  <Quote className="w-6 h-6 text-gold mb-6" strokeWidth={1.2} />
                  <p className="font-serif italic text-lg leading-relaxed text-noir/90 flex-1">
                    «{t.text}»
                  </p>
                  <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                    <span className="text-sm tracking-wide text-noir">{t.name}</span>
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-3 h-3 fill-gold text-gold" strokeWidth={0} />
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section id="sobre" className="py-28 lg:py-40 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-16 items-center">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] tracking-wider-luxe uppercase text-gold mb-6">Sobre Fiore</p>
            <h2 className="font-serif text-4xl lg:text-6xl leading-[1.05] mb-10">
              Una boutique
              <br />
              <em className="italic text-gold/90 font-light">en el corazón</em>
              <br />
              de Murcia.
            </h2>
            <div className="space-y-5 text-muted-foreground text-lg font-light leading-relaxed max-w-xl">
              <p>
                Desde nuestro espacio en C. Jabonerías, vestimos a las mujeres de Murcia para sus
                celebraciones más importantes: bodas, ceremonias, fiestas y momentos únicos.
              </p>
              <p>
                Detrás de cada vestido hay una conversación, una emoción y un equipo que cuida cada
                detalle como si fuera el suyo propio.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200} className="lg:col-span-5">
            <div className="img-zoom aspect-[3/4] relative">
              <img
                src={lookbook1}
                alt="Vestido editorial Fiore lookbook"
                loading="lazy"
                width={1024}
                height={1280}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden lg:block bg-noir text-ivory px-8 py-6">
                <p className="font-serif text-3xl">+15</p>
                <p className="text-[10px] tracking-wider-luxe uppercase text-gold mt-1">
                  Años vistiendo Murcia
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* VISÍTANOS */}
      <section id="visitanos" className="bg-noir text-ivory">
        <div className="grid lg:grid-cols-2">
          <div className="px-6 lg:px-16 py-20 lg:py-28">
            <Reveal>
              <p className="text-[11px] tracking-wider-luxe uppercase text-gold mb-6">Visítanos</p>
              <h2 className="font-serif text-4xl lg:text-5xl mb-10 leading-tight">
                Ven a probar
                <br />
                <em className="italic text-gold/90 font-light">tu vestido ideal.</em>
              </h2>

              <div className="space-y-8">
                <div className="flex gap-5">
                  <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-wider-luxe uppercase text-gold/80 mb-2">
                      Dirección
                    </p>
                    <p className="text-ivory/90 font-light">
                      C. Jabonerías, 3<br />
                      30001 Murcia · España
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Phone className="w-5 h-5 text-gold flex-shrink-0 mt-1" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-wider-luxe uppercase text-gold/80 mb-2">
                      Teléfonos
                    </p>
                    <a
                      href="tel:+34968222692"
                      className="block text-ivory hover:text-gold transition"
                    >
                      968 22 26 92
                    </a>
                    <a
                      href="tel:+34968227139"
                      className="block text-ivory/70 hover:text-gold transition text-sm mt-1"
                    >
                      968 227 139
                    </a>
                  </div>
                </div>

                <div className="flex gap-5">
                  <Clock className="w-5 h-5 text-gold flex-shrink-0 mt-1" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-wider-luxe uppercase text-gold/80 mb-2">
                      Horario
                    </p>
                    <ul className="space-y-1 text-ivory/85 font-light text-sm">
                      <li className="flex justify-between gap-8">
                        <span>Lunes a Jueves</span>
                        <span>10:00–13:30 · 17:00–20:30</span>
                      </li>
                      <li className="flex justify-between gap-8">
                        <span>Viernes</span>
                        <span className="text-ivory/50">Cerrado</span>
                      </li>
                      <li className="flex justify-between gap-8">
                        <span>Sábado</span>
                        <span>10:00–14:00 · 17:00–20:00</span>
                      </li>
                      <li className="flex justify-between gap-8">
                        <span>Domingo</span>
                        <span className="text-ivory/50">Cerrado</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-12">
                <a
                  href="https://maps.google.com/?q=C.+Jaboner%C3%ADas+3,+30001+Murcia"
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex items-center justify-center gap-3 bg-gold text-noir px-8 py-4 text-xs tracking-luxe uppercase hover:bg-ivory transition"
                >
                  Cómo llegar{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="tel:+34968222692"
                  className="inline-flex items-center justify-center gap-3 border border-ivory/40 px-8 py-4 text-xs tracking-luxe uppercase hover:bg-ivory hover:text-noir transition"
                >
                  <Phone className="w-4 h-4" /> Llamar
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative min-h-[400px] lg:min-h-full">
            <iframe
              title="Mapa Fiore Murcia"
              src="https://www.google.com/maps?q=C.%20Jaboner%C3%ADas%203%2C%2030001%20Murcia&output=embed"
              className="absolute inset-0 w-full h-full grayscale contrast-110"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-noir text-ivory/70 border-t border-ivory/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid md:grid-cols-3 gap-10">
          <div>
            <p className="font-serif text-3xl text-ivory">Fiore</p>
            <p className="text-[10px] tracking-wider-luxe uppercase text-gold mt-2">
              Boutique · Murcia
            </p>
            <p className="text-sm font-light mt-6 max-w-xs">
              Vestidos de fiesta, ceremonia, novia, madrina y complementos.
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-wider-luxe uppercase text-gold mb-4">Contacto</p>
            <p className="text-sm font-light">C. Jabonerías, 3 · 30001 Murcia</p>
            <a
              href="tel:+34968222692"
              className="text-sm font-light block mt-2 hover:text-gold transition"
            >
              968 22 26 92
            </a>
            <a
              href="https://instagram.com/fiore.murcia"
              target="_blank"
              rel="noopener"
              className="text-sm font-light block mt-2 hover:text-gold transition"
            >
              @fiore.murcia
            </a>
          </div>
          <div>
            <p className="text-[10px] tracking-wider-luxe uppercase text-gold mb-4">Horario</p>
            <p className="text-sm font-light">L–J · 10:00–13:30 / 17:00–20:30</p>
            <p className="text-sm font-light">S · 10:00–14:00 / 17:00–20:00</p>
            <p className="text-sm font-light text-ivory/40 mt-1">V y D cerrado</p>
          </div>
        </div>
        <div className="border-t border-ivory/10 py-6 text-center text-[10px] tracking-luxe uppercase text-ivory/40">
          © {new Date().getFullYear()} Fiore Chic SL · Todos los derechos reservados
        </div>
      </footer>

      <MobileCallBar />
    </div>
  );
}
