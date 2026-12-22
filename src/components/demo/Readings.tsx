import { useState } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import type { Screen } from "./types";
import "./readings.css";

type Reading = "wet" | "temperature" | "soil" | "pressure";
type Props = {
  screen: Reading | "frost";
  go: (screen: Screen) => void;
  back: () => void;
  backLabel?: string;
  gxOn: boolean;
  alerts: boolean;
  setAlerts: (value: boolean) => void;
  threshold: number;
  setThreshold: (value: number) => void;
};

const number = (value: number) => value.toFixed(1).replace(".", ",").replace("-", "−");
const degrees = (value: number) => `${number(value)}°`;
const wet = 0.9;
const dry = 2.1;
const readings = {
  wet: {
    title: "Mokry termometr", unit: "°", min: 0, max: 6, color: "#0665cc",
    trend: "Spada", pace: "o 0,4° na godzinę",
    day: [2.4, 1.9, 1.3, 0.6, 1.7, 3.8, 5.3, 5.6, 5.0, 3.5, 1.7, wet],
    week: [4.1, 2.3, 3.5, 4.7, 3.6, 2.5, 4, 2.1, 1.8, 2.2, 1.7, 2.4, 0.6, 5.6, wet],
  },
  temperature: {
    title: "Temperatura", unit: "°", min: 0, max: 8, color: "#0665cc",
    trend: "Spada", pace: "o 0,3° na godzinę",
    day: [3.2, 2.5, 1.8, 1.1, 2.5, 4.3, 6.1, 6.6, 5.4, 4.1, 2, 1.4],
    week: [6.8, 4.3, 6.2, 2.1, 5.8, 4.4, 7.2, 3.6, 5.1, 2.2, 3.2, 1.1, 6.6, 1.4],
  },
  soil: {
    title: "Wilgotność gleby", unit: "%", min: 20, max: 40, color: "#286049",
    trend: "Rośnie", pace: "od 2 godzin",
    day: [28, 27, 27, 26, 26, 25, 25, 25, 24, 24, 24, 27, 31],
    week: [30, 29, 34, 33, 32, 31, 30, 28, 27, 26, 25, 24, 31],
  },
  pressure: {
    title: "Ciśnienie", unit: " bar", min: 0, max: 4, color: "#0665cc",
    trend: "Stabilne", pace: "Pompa pracuje",
    day: [0, 0, 0, 3.1, 3.2, 0, 0, 0, 0, 0, 0, 0, 3.1, 3.2],
    week: [0, 3.1, 3.2, 0, 3.3, 0, 0, 3.2, 0, 0, 3.1, 0, 3.2],
  },
};

function History({ screen, threshold, alerts, gxOn, go }: Props & { screen: Reading }) {
  const [week, setWeek] = useState(false);
  const sensor = readings[screen];
  const stopped = screen === "pressure" && !gxOn;
  const series = [...(week ? sensor.week : sensor.day)];
  if (stopped) series[series.length - 1] = 0;
  const format = (n: number) => (screen === "soil" ? n : number(n)) + sensor.unit;
  const showAlert = screen === "wet" && alerts;
  const min = showAlert ? Math.min(sensor.min, Math.floor(threshold)) : sensor.min;
  const max = showAlert ? Math.max(sensor.max, Math.ceil(threshold)) : sensor.max;
  const y = (v: number) => 70 - (v - min) / (max - min) * 55;
  const points = series.map((value, i) => `${16 + i * 189 / (series.length - 1)},${y(value)}`);
  const value = series[series.length - 1];
  return <>
    <h3>{sensor.title}</h3>
    <p>{screen === "temperature" ? "Sad górny" : "Przy stawie"}, odczyt 2 min temu</p>
    <div className="rd-card rd-history" style={{ color: sensor.color }}>
      <div className="rd-trend">
        <strong>{format(value)}</strong>
        <div><b>{stopped ? "Brak ciśnienia" : sensor.trend}</b><small>{stopped ? "Pompa wyłączona" : sensor.pace}</small></div>
      </div>
      <div className="rd-range" role="group" aria-label="Zakres historii pomiarów">
        <button type="button" aria-pressed={!week} onClick={() => setWeek(false)}>24 godziny</button>
        <button type="button" aria-pressed={week} onClick={() => setWeek(true)}>7 dni</button>
      </div>
      <svg className="rd-graph" viewBox="0 0 210 103" role="img"
        aria-label={`${sensor.title}, ${week ? "7 dni" : "24 godziny"}. Minimum ${format(Math.min(...series))}, maksimum ${format(Math.max(...series))}.`}>
        {[max, (max + min) / 2, min].map(tick => <g key={tick}>
          <path d={`M0 ${y(tick)}h208`} stroke="#ebebef" strokeWidth=".8" />
          <text x="0" y={y(tick) - 2}>{String(tick).replace(".", ",")}{sensor.unit}</text>
        </g>)}
        {showAlert && <>
          <path d={`M0 ${y(threshold)}h208`} stroke="#9e6122" strokeWidth=".8" strokeDasharray="3 3" />
          <text x="208" y={y(threshold) + 9} textAnchor="end" fill="#89440d" stroke="white" strokeWidth="2" paintOrder="stroke">
            ostrzeżenie {degrees(threshold)}
          </text>
        </>}
        <polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="205" cy={y(value)} r="3.6" fill="currentColor" stroke="white" strokeWidth="1.5" />
        <text x="14" y="98">{week ? "7 dni temu" : "wczoraj"}</text>
        <text x="105" y="98" textAnchor="middle">{week ? "3 dni temu" : "12 h temu"}</text>
        <text x="205" y="98" textAnchor="end">teraz</text>
      </svg>
    </div>
    <div className="rd-card rd-rows">
      {screen === "wet" && <div>Suchy termometr <b>{degrees(dry)}</b></div>}
      <div>Najniżej {week ? "w tym tygodniu" : "od wczoraj"} <b>{format(Math.min(...series))}{screen === "wet" && !week && " o 4:10"}</b></div>
      {screen !== "wet" && <div>Najwyżej {week ? "w tym tygodniu" : "od wczoraj"} <b>{format(Math.max(...series))}</b></div>}
      <div>Bateria <b>Dobra</b></div>
    </div>
    <h4>{screen === "wet" ? "Korzysta z niego" : "Zobacz też"}</h4>
    <div className="rd-card rd-rows">
      {screen === "wet" && <button type="button" onClick={() => go("frost")}>Ostrzeżenie o przymrozku <span>{alerts ? "próg " + degrees(threshold) : "wyłączone"} <ChevronRight /></span></button>}
      {(screen === "wet" || screen === "pressure") && <button type="button" onClick={() => go("gx")}>
        Pompa <span>{screen === "wet" ? "temperatura" : "ciśnienie"} <ChevronRight /></span>
      </button>}
      {screen === "soil" && <button type="button" onClick={() => go("field")}>Sad przy stawie <span>pomiary <ChevronRight /></span></button>}
      {screen === "temperature" && <button type="button" onClick={() => go("farm")}>Gospodarstwo <span>mapa <ChevronRight /></span></button>}
    </div>
  </>;
}

function Frost({ alerts, setAlerts, threshold, setThreshold, go }: Props) {
  const difference = wet - threshold;
  return <>
    <h3>Przymrozek</h3>
    <p>Dziś w nocy do −2°, najzimniej około 3:00</p>
    <div className="rd-card rd-alert">
      <span>Mokry termometr teraz</span>
      <strong>{degrees(wet)}</strong>
      <p>Suchy {degrees(dry)}. {!alerts ? "Ostrzeżenie wyłączone" : difference > 0 ? "Do ostrzeżenia zostało " + degrees(difference) : "Próg ostrzeżenia osiągnięty"}</p>
      <button type="button" role="switch" aria-label="Powiadom mnie o przymrozku" aria-checked={alerts} onClick={() => setAlerts(!alerts)}>
        <span><b>Powiadom mnie</b><small>Na telefon, od razu</small></span><i aria-hidden="true" />
      </button>
    </div>
    <div className="rd-card rd-trigger">
      <h4>Ostrzeż, gdy mokry termometr spadnie do</h4>
      <div>
        <button type="button" aria-label="Obniż próg ostrzeżenia o pół stopnia" disabled={threshold <= -5} onClick={() => setThreshold(threshold - 0.5)}><Minus /></button>
        <output>{degrees(threshold)}</output>
        <button type="button" aria-label="Podnieś próg ostrzeżenia o pół stopnia" disabled={threshold >= 5} onClick={() => setThreshold(threshold + 0.5)}><Plus /></button>
      </div>
    </div>
    <div className="rd-card rd-rows">
      <div>Pompa <span>Odpowiada</span></div>
      <div>Zawory <span>Odpowiadają, 2 min temu</span></div>
    </div>
    <button type="button" className="rd-to-pump" onClick={() => go("gx")}>Przejdź do pompy</button>
    <p className="rd-note">Aplikacja tylko ostrzega. Pompę i zawory włączasz sam. Przed nocą aplikacja sprawdza, czy odpowiadają.</p>
  </>;
}

export default function Readings(props: Props) {
  const { screen, back, backLabel = "Wróć" } = props;
  const dark = screen === "frost";
  return <div className={dark ? "rd-screen rd-dark" : "rd-screen"}>
    <button className="rd-back" type="button" onClick={back}><ChevronLeft />{backLabel}</button>
    {dark ? <Frost {...props} /> : <History key={screen} {...props} screen={screen} />}
  </div>;
}
