import { Link } from "react-router-dom";
import { ArrowUpRight, CalendarClock, Gauge, Play, QrCode } from "lucide-react";
import { useFilm } from "./Film";
import { productImage } from "./Applications";

const steps = [
  { icon: Gauge, title: "Sprawdź, czy woda płynie", text: "Po uruchomieniu pompy sprawdź ciśnienie w instalacji. Przy motopompie GX widzisz też, ile paliwa zostało w zbiorniku.", scene: "pressure", time: "0:08" },
  { icon: CalendarClock, title: "Zaplanuj podlewanie", text: "Wybierz dni, godzinę startu i czas nawadniania. Pompa włączy się zgodnie z planem, bez dojazdu do sadu.", scene: "schedule", time: "0:17" },
  { icon: QrCode, title: "Dodaj czujnik kodem QR", text: "Zeskanuj kod w aplikacji i przypisz PLUVI Sensor do kwatery. Możesz korzystać z niego samodzielnie lub razem z GX.", scene: "qr", time: "0:51" },
] as const;

export default function HowItWorks() {
  const { openFilm } = useFilm();
  return <section className="how-section site-section" aria-labelledby="how-title">
    <div className="container mx-auto px-4 lg:px-8">
      <p className="section-kicker">OD POMPY DO TELEFONU</p>
      <h2 id="how-title" className="font-display text-3xl md:text-4xl">Jak działa PLUVI?</h2>
      <div className="how-layout">
        <figure className="how-photo">
          <img src={productImage("controller")} alt="Grafitowy sterownik PLUVI 3.3 przypięty opaskami do słupka w sadzie" loading="lazy" decoding="async" />
          <figcaption>Sterownik PLUVI 3.3 w sadzie</figcaption>
        </figure>
        <div>
          <ol className="how-steps">{steps.map(step => <li key={step.title}>
            <span className="how-step-icon"><step.icon size={24} aria-hidden="true" /></span>
            <div><h3>{step.title}</h3><p>{step.text}</p>
              <button type="button" className="how-scene" aria-haspopup="dialog"
                aria-label={`Obejrzyj fragment od ${step.time}. ${step.title}`} onClick={() => openFilm(step.scene)}>
                <Play size={12} fill="currentColor" aria-hidden="true"/> Zobacz w filmie <span>{step.time}</span>
              </button>
            </div>
          </li>)}</ol>
          <Link to="/aplikacja" className="hero-primary how-link">Wypróbuj aplikację <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </section>;
}
