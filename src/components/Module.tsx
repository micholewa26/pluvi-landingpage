import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { moduleSection } from "../data/content";
import { measurements } from "../data/configurator";
import { productImage } from "./Applications";

const modules = [
  {
    title: "Sterownik PLUVI 3.3",
    photo: "electric",
    alt: "PLUVI 3.3 na słupku połączony przewodem ze skrzynką elektryczną pompy",
    caption: "PLUVI Electric przy skrzynce elektrycznej",
    text: moduleSection.controller,
    chips: ["PLUVI GX", "PLUVI Electric"],
    href: "/oferta",
    link: "Porównaj zestawy do pomp",
  },
  {
    title: "PLUVI Sensor",
    photo: "sensor",
    alt: "PLUVI Sensor na osobnym słupku w kwitnącym sadzie",
    caption: "PLUVI Sensor w kwaterze sadu",
    text: moduleSection.sensor,
    chips: measurements.map(item => item.title),
    href: "/oferta?produkt=sensor",
    link: "Wybierz rodzaj pomiaru",
  },
] as const;

export default function Module() {
  return (
    <section id="modules" className="py-20 md:py-28 bg-hero relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">
            Sterownik i <span className="text-gradient">moduł pomiarowy</span>
          </h2>
          <p className="text-white/75 text-lg">{moduleSection.sub}</p>
        </div>
        <div className="max-w-5xl mx-auto space-y-16">
          {modules.map((item, index) => (
            <article key={item.photo} className="grid md:grid-cols-2 items-center gap-7 lg:gap-12">
              <figure className={index === 1 ? "md:order-last" : ""}>
                <img src={productImage(item.photo)} alt={item.alt} loading="lazy"
                  decoding="async" className="w-full aspect-[4/3] rounded-xl object-cover" />
                <figcaption className="pt-3 text-white/70 text-xs tracking-wide">{item.caption}</figcaption>
              </figure>
              <div>
                <h3 className="font-display text-2xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-base leading-relaxed mb-6 text-white/75">{item.text}</p>
                <ul className="flex flex-wrap gap-2">
                  {item.chips.map(chip => <li key={chip} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs font-medium text-white/80">{chip}</li>)}
                </ul>
                <Link to={item.href} className="hero-primary mt-7">{item.link}<ArrowUpRight size={17} /></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
