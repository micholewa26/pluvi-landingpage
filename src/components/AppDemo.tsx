import { useRef, useState, useLayoutEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { CalendarClock, ChevronRight, Gauge, Map, RotateCcw, Snowflake, Thermometer } from "lucide-react";
import AddDevice from "./demo/AddDevice";
import FarmMap from "./demo/FarmMap";
import Orchard, { Pump } from "./demo/Orchard";
import Readings from "./demo/Readings";
import Schedule, { initialPlan } from "./demo/Schedule";
import type { Screen } from "./demo/types";
import "./demo/demo.css";

const sections = [
  { id: "farm", title: "Mapa gospodarstwa", short: "Mapa", icon: Map, hint: "Wybierz sad na mapie, żeby sprawdzić, co w nim pracuje." },
  { id: "gx", title: "Sterowanie pompą", short: "Pompa", icon: Gauge, hint: "Zatrzymaj motopompę i zobacz, jak zmienia się ciśnienie wody." },
  { id: "wet", title: "Pomiary i historia", short: "Pomiary", icon: Thermometer, hint: "Porównaj temperaturę suchego i mokrego termometru. Sprawdź przebieg pomiarów z tygodnia." },
  { id: "frost", title: "Ostrzeżenie o przymrozku", short: "Alarm", icon: Snowflake, hint: "Zmień próg ostrzeżenia. Decyzja o uruchomieniu pompy należy do Ciebie." },
  { id: "schedule", title: "Plan nawadniania", short: "Plan", icon: CalendarClock, hint: "Wybierz dni tygodnia i ustaw godzinę rozpoczęcia oraz czas podlewania." },
] as const;

const titles: Record<Screen, string> = {
  farm: "Mapa", qr: "Dodaj urządzenie", field: "Sad przy stawie", gx: "Pompa spalinowa", electric: "Pompa elektryczna",
  offline: "Sad za drogą", wet: "Mokry termometr", pressure: "Ciśnienie", soil: "Wilgotność gleby",
  temperature: "Temperatura", frost: "Przymrozek", schedule: "Nawadnianie",
};

function group(screen: Screen) {
  switch (screen) {
    case "qr": case "field": return "farm";
    case "electric": case "offline": return "gx";
    case "temperature": case "pressure": case "soil": return "wet";
    default: return screen;
  }
}

function Demo({ page, reset, alarm }: { page: boolean; reset: () => void; alarm: boolean }) {
  const Heading = page ? "h1" : "h2";
  const [history, setHistory] = useState<Screen[]>(alarm ? ["farm", "field", "gx"] : ["farm"]);
  const [gxOn, setGxOn] = useState(!alarm);
  const [electricOn, setElectricOn] = useState(true);
  const [valveA, setValveA] = useState(true);
  const [valveB, setValveB] = useState(false);
  const [alerts, setAlerts] = useState(true);
  const [threshold, setThreshold] = useState(0.5);
  const [plan, setPlan] = useState(initialPlan);
  const [restarted, setRestarted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const screen = history[history.length - 1];
  const backLabel = titles[history[history.length - 2] ?? "farm"];
  const active = group(screen);
  const go = (next: Screen) => setHistory(stack => {
    const index = stack.indexOf(next);
    return index < 0 ? [...stack, next] : stack.slice(0, index + 1);
  });
  const back = () => setHistory(stack => stack.length > 1 ? stack.slice(0, -1) : stack);
  const common = { go, back, backLabel };

  useLayoutEffect(() => {
    if (panel.current) panel.current.scrollTop = 0;
  }, [screen]);

  function view() {
    if (screen === "qr") return <AddDevice close={() => go("farm")} />;
    if (screen === "farm") return <FarmMap go={go} gxOn={gxOn} electricOn={electricOn}
      valveA={valveA} valveB={valveB} alerts={alerts} />;
    if (screen === "field") return <Orchard {...common} gxOn={gxOn} restarted={restarted}
      valveA={valveA} valveB={valveB} setValveA={setValveA} setValveB={setValveB}
      plan={plan} alerts={alerts} threshold={threshold} />;
    if (screen === "gx" || screen === "electric" || screen === "offline") {
      return <Pump {...common} screen={screen} on={screen === "gx" ? gxOn : electricOn}
        alarm={alarm && screen === "gx" && !restarted}
        toggle={() => {
          if (screen === "gx") { setGxOn(!gxOn); setRestarted(true); }
          else if (screen === "electric") setElectricOn(!electricOn);
        }} restarted={restarted} plan={plan}/>;
    }
    if (screen === "schedule") return <Schedule plan={plan} onSave={setPlan} back={back} backLabel={backLabel}/>;
    return <Readings {...common} screen={screen} gxOn={gxOn} threshold={threshold}
      setThreshold={setThreshold} alerts={alerts} setAlerts={setAlerts} />;
  }

  return <section className={"pl-demo" + (page ? " pl-demo-page" : "")} aria-labelledby="demo-heading">
    <div className="pl-demo-layout">
      <div className="pl-intro">
        <p className="pl-kicker"><span/> Aplikacja PLUVI</p>
        {alarm && screen === "gx" && !restarted ? <>
          <Heading id="demo-heading">03:00 <span>Pompa stanęła.</span></Heading>
          <p className="pl-deck">Symulacja nocnego alarmu. Sprawdź ciśnienie i poziom paliwa w sadzie przy stawie. Zobacz, jak zmienią się odczyty po uruchomieniu pompy.</p>
        </> : <>
          <Heading id="demo-heading">Twój sad <span>w telefonie.</span></Heading>
          <p className="pl-deck">Wypróbuj aplikację na przykładowym gospodarstwie. Wybierz widok lub kliknij bezpośrednio na ekranie telefonu.</p>
        </>}
        <div className="pl-menu" role="group" aria-label="Wybierz ekran aplikacji">
          {sections.map(({ id, title, short, icon: Icon, hint }) => (
            <button type="button" key={id} aria-label={title} aria-pressed={id === active} aria-controls="pl-phone"
              onClick={() => setHistory(id === "farm" ? ["farm"] : ["farm", id])}>
              <Icon size={22} strokeWidth={1.6} aria-hidden="true"/>
              <span className="pl-link-label">{title}
                {active === id && <small>{screen === "electric" ? "Sprawdź stan pompy elektrycznej w Sadzie górnym."
                  : screen === "offline" ? "Zobacz, jak aplikacja sygnalizuje brak łączności z pompą."
                  : screen === "gx" && !gxOn ? "Uruchom motopompę ponownie i sprawdź jej stan na mapie."
                  : screen === "qr" ? "Dotknij pola skanowania, żeby dodać przykładowy PLUVI Sensor."
                  : screen === "field" ? "Sprawdź pomiary, przełącz zawór lub przejdź do pompy."
                  : active === "wet" && screen !== "wet" ? "Przełącz zakres czasu, żeby porównać zmiany odczytów." : hint}</small>}
              </span>
              <span className="pl-short">{short}</span>
              <ChevronRight className="pl-next" size={18} aria-hidden="true"/>
            </button>
          ))}
        </div>
      </div>
      <div className="pl-device">
        <div className="pl-shell">
          <div className="pl-app" id="pl-phone" role="region" aria-label="Interaktywna demonstracja PLUVI">
            <div className="pl-viewport" ref={panel}>
              <span className="sr-only" aria-live="polite">{titles[screen]}</span>
              {view()}
            </div>
          </div>
        </div>
      </div>
      <div className="pl-foot">
        <span>Symulacja bez połączenia z urządzeniami</span>
        <button type="button" onClick={reset}><RotateCcw size={14} /> Od początku</button>
      </div>
    </div>
  </section>;
}

export default function AppDemo({ page = false }: { page?: boolean }) {
  const [version, setVersion] = useState(0);
  const [params, setParams] = useSearchParams();
  const alarm = page && params.get("scena") === "alarm";
  function reset() {
    if (alarm) {
      const next = new URLSearchParams(params);
      next.delete("scena");
      setParams(next, { replace: true });
    } else setVersion(v => v + 1);
  }
  return <Demo key={alarm ? "alarm" : version} page={page} alarm={alarm} reset={reset} />;
}
