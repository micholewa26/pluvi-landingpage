import { BellRing, ChevronRight, Play, Snowflake } from "lucide-react";
import { Link } from "react-router-dom";
import { useFilm } from "./Film";
import "./night-alarm.css";

export default function NightAlarm() {
  const { openFilm } = useFilm();
  return <section className="night-alarm" aria-labelledby="night-title">
    <img className="night-blossom" src={`${import.meta.env.BASE_URL}images/oferta/przymrozek.webp`}
      alt="" loading="lazy" decoding="async" width="1280" height="720" />
    <div className="night-inner container mx-auto px-4 lg:px-8">
      <div className="night-story">
        <p className="night-kicker"><Snowflake size={18} aria-hidden="true"/> 03:00 <span/> Przymrozek w sadzie</p>
        <h2 id="night-title">Pompa stanęła?<br/><span>PLUVI Cię obudzi.</span></h2>
        <p className="night-copy">PLUVI Sensor ostrzega o ryzyku przymrozku. Jeśli w trakcie zraszania pompa nagle się zatrzyma, telefon zaalarmuje Cię także w nocy.</p>
        <button type="button" className="hero-spot" aria-haspopup="dialog" onClick={() => openFilm("alarm")}>
          <span><Play size={16} fill="currentColor" aria-hidden="true"/></span>
          Obejrzyj nocny alarm <small>od 0:35</small>
        </button>
      </div>
      <Link to="/aplikacja?scena=alarm" className="night-notification">
        <span className="night-bell"><BellRing size={22} strokeWidth={1.7} aria-hidden="true"/></span>
        <span>
          <strong>Pompa GX nie pracuje</strong>
          <span>Sad przy stawie · 0,0 bar</span>
          <span className="night-try">Sprawdź pompę w demo <ChevronRight size={16} aria-hidden="true"/></span>
        </span>
      </Link>
    </div>
  </section>;
}
