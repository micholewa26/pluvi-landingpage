import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import { useFilm } from "./Film";
import { hero } from "../data/content";
import { pumpTypes } from "../data/configurator";

const Hero = () => {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const { openFilm, watching } = useFilm();
  const [paused, setPaused] = useState<boolean | null>(null);
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const wantsPlayback = !(paused ?? (reduced || connection?.saveData));
  const [playing, setPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.025, 1]);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    let visible = false;
    const sync = () => {
      if (visible && !document.hidden && wantsPlayback && !watching) {
        player.play().catch(() => setPlaying(false));
      } else {
        player.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(player);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [wantsPlayback, watching]);

  return (
    <section ref={section} className="cinema-hero" aria-labelledby="hero-title">
      <motion.div className="cinema-media" style={{ scale: reduced ? 1 : scale }}>
        <video ref={video} poster={`${import.meta.env.BASE_URL}images/oferta/poster.webp`}
          muted loop playsInline preload="none" aria-hidden="true"
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}>
          <source media="(max-width: 700px) and (orientation: portrait)" src={`${import.meta.env.BASE_URL}videos/sad-mobile.mp4`} type="video/mp4" />
          <source src={`${import.meta.env.BASE_URL}videos/sad.mp4`} type="video/mp4" />
        </video>
      </motion.div>
      <div className="cinema-shade" />
      <div className="cinema-content">
        <div className="hero-eyebrow"><span /> PLUVI / {hero.badge}</div>
        <h1 id="hero-title">{hero.titleLines.map((line, i) => <span key={line} className={i === 2 ? "hero-soft" : ""}>{line}.</span>)}</h1>
        <p className="hero-intro">{hero.description2}</p>
        <div className="hero-actions">
          <Link to="/konfigurator" className="hero-primary">Dobierz zestaw<ArrowUpRight size={19} /></Link>
          <button type="button" className="hero-spot" aria-haspopup="dialog" onClick={() => openFilm("start")}>
            <span><Play size={16} fill="currentColor" aria-hidden="true" /></span>
            Obejrzyj film <small>1:00</small>
          </button>
        </div>
      </div>
      <button type="button" className="hero-play" aria-label={playing ? "Wstrzymaj film w tle" : "Odtwórz film w tle"} onClick={() => {
        if (video.current?.paused) {
          setPaused(false);
          video.current.play().catch(() => setPlaying(false));
        } else setPaused(true);
      }}>
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <div className="hero-bottom">
        <button type="button" className="hero-scroll" onClick={() => document.getElementById("overview")?.scrollIntoView()}>
          <ArrowDown size={19} /><span>Porównaj rozwiązania</span>
        </button>
        <div className="hero-facts">
          {pumpTypes.map(product => <Link className="hero-fact" key={product.id} to={`/oferta?produkt=${product.id}`}>
            <product.icon size={20} aria-hidden="true" />
            <div><strong>{product.name}</strong><span>{product.kind}</span></div>
          </Link>)}
        </div>
      </div>
    </section>
  );
};
export default Hero;
