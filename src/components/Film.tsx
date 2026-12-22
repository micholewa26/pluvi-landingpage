import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import "./film.css";

const chapters = [
  { title: "Pompy", start: 0 },
  { title: "Ciśnienie i paliwo", start: 8 },
  { title: "Harmonogram", start: 17 },
  { title: "PLUVI Sensor", start: 25 },
  { title: "Nocny alarm", start: 35 },
  { title: "Kod QR", start: 51 },
];

const scenes = {
  start: 0, gx: 1.64, electric: 5.64, pressure: 8, schedule: 17,
  sensor: 25, alarm: 35, qr: 51,
};
type Scene = keyof typeof scenes;
const FilmContext = createContext<{ openFilm: (scene: Scene) => void; watching: boolean } | null>(null);

export function useFilm() {
  const film = useContext(FilmContext);
  if (!film) throw new Error("FilmProvider is missing");
  return film;
}

export function FilmProvider({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState<Scene | null>(null);
  return <FilmContext.Provider value={{ openFilm: setScene, watching: scene !== null }}>
    {children}
    {scene && <FilmDialog start={scenes[scene]} dismiss={() => setScene(null)} />}
  </FilmContext.Provider>;
}

function FilmDialog({ start, dismiss }: { start: number; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [position, setPosition] = useState(start);
  const [failed, setFailed] = useState(false);

  function playFrom(seconds: number) {
    const video = player.current;
    if (!video) return;
    video.currentTime = seconds;
    setPosition(seconds);
    // Native controls stay available if the browser blocks playback with sound.
    video.play().catch(() => {});
  }

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const video = player.current!;
    modal.showModal();
    playFrom(start);
    return () => {
      video.pause();
      modal.close();
    };
  }, [start]);

  return <dialog className="pl-spot" ref={dialog} aria-labelledby="film-title"
    onCancel={dismiss} onClick={event => { if (event.target === event.currentTarget) dismiss(); }}>
    <div className="film-body">
      <div className="film-toolbar">
        <h2 id="film-title">PLUVI <span>Twój sad pod kontrolą</span></h2>
        <button type="button" aria-label="Zamknij film" onClick={dismiss}><X size={21}/></button>
      </div>
      <video ref={player} src={`${import.meta.env.BASE_URL}videos/pluvi-60s.mp4`}
        controls playsInline aria-label="PLUVI w minutę" onError={() => setFailed(true)}
        onTimeUpdate={event => setPosition(event.currentTarget.currentTime)}>
        <track kind="captions" src={`${import.meta.env.BASE_URL}videos/pluvi-60s.vtt`} srcLang="pl" label="Polski" />
      </video>
      {failed ? <p role="alert">Nie udało się odtworzyć filmu. Zamknij odtwarzacz i spróbuj ponownie.</p> :
        <div className="film-chapters" role="group" aria-label="Przejdź do sceny">
          {chapters.map(({ title, start: time }, i) => <button key={time} type="button"
            aria-current={position >= time && position < (chapters[i+1]?.start ?? Infinity) ? "true" : undefined}
            onClick={() => playFrom(time)}>
            <span>0:{String(time).padStart(2, "0")}</span>{title}
          </button>)}
        </div>}
    </div>
  </dialog>;
}
