import { useId, useState } from "react";
import {
  QrCode, Bell, ChevronRight, ChevronsLeftRight, Droplet, Gauge, Layers,
  Play, Snowflake, Square, Thermometer, TriangleAlert, WifiOff,
  type LucideIcon,
} from "lucide-react";
import type { Screen } from "./types";
import "./farm-map.css";

type Props = {
  go: (screen: Screen) => void;
  gxOn: boolean;
  electricOn: boolean;
  valveA: boolean;
  valveB: boolean;
  alerts: boolean;
};

type MapItem = {
  screen: Screen;
  name: string;
  detail: string;
  value: string;
  icon: LucideIcon;
  tone: "green" | "grey" | "blue" | "orange";
};

function Orchard({ contrast }: { contrast: boolean }) {
  const rows = useId();
  const plots = [
    "M13 163 179 146 195 262 22 284Z",
    "M230 136 407 146 399 306 237 293Z",
    "M18 331 218 315 232 474 31 497Z",
  ];
  return (
    <svg className="farm-land" viewBox="0 0 390 840" aria-hidden="true">
      <defs>
        <pattern id={rows} width="12" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
          <path d="M5 0V13" stroke={contrast ? "#b0c899" : "#6b875d"} opacity=".16" strokeWidth="5" />
          <circle cx="5" cy="5" r={contrast ? 4 : 2.8} fill={contrast ? "#2d5839" : "#8fae84"} opacity={contrast ? ".84" : ".36"} />
          <circle cx="4" cy="4" r="2" fill={contrast ? "#6d9454" : "#afc59e"} opacity=".6" />
        </pattern>
      </defs>
      <rect width="390" height="840" fill={contrast ? "#a4af86" : "#edefe6"} />
      <path d="M0 0H204L208 127 0 149ZM224 0H390V138L224 126ZM30 527 225 499 244 654 41 692Z" fill={contrast ? "#809364" : "#e4e9dc"} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M210 -10 207 110 221 302 240 544M-14 317 217 301 410 314M-10 521 240 488" stroke="#667866" opacity=".12" strokeWidth="16" />
        <path d="M210 -10 207 110 221 302 240 544M-14 317 217 301 410 314M-10 521 240 488" stroke={contrast ? "#e4d7b4" : "#fff"} strokeWidth="10" />
      </g>
      <path d="M259 402C264 367 310 344 349 358S399 422 348 440C321 450 246 456 259 402Z" fill={contrast ? "#729ab0" : "#bbdcf1"} />
      {plots.map((outline, i) => <g key={outline}>
        <path d={outline} fill={contrast ? "#62814e" : i === 2 ? "#d0e1c7" : "#dce9d5"} />
        <path d={outline} fill={`url(#${rows})`} stroke={contrast ? "#f8f6dd" : "#31503e"} strokeDasharray={i === 2 ? undefined : "6 7"} strokeWidth="2.2" />
      </g>)}
    </svg>
  );
}

function Marker({ item }: { item: MapItem }) {
  const Icon = item.icon;
  return <span aria-hidden="true" className={`farm-symbol farm-${item.tone}`}>
    <Icon fill={Icon === Play || Icon === Square ? "currentColor" : "none"} />
  </span>;
}

export default function FarmMap({ go, gxOn, electricOn, valveA, valveB, alerts }: Props) {
  const [tab, setTab] = useState<"Pompy" | "Zawory" | "Czujniki">("Pompy");
  const [contrast, setContrast] = useState(false);
  const pump = (on: boolean) => ({
    value: on ? "Pracuje" : "Wyłączona", icon: on ? Play : Square,
    tone: on ? "green" as const : "grey" as const,
  });
  const valve = (open: boolean, name: string, detail: string): MapItem => ({
    screen: "field", name, detail, value: open ? "Otwarty" : "Zamknięty",
    icon: ChevronsLeftRight, tone: open ? "green" : "grey",
  });
  const pumps: MapItem[] = [
    { screen: "gx", name: "Pompa spalinowa", detail: "Sad przy stawie", ...pump(gxOn) },
    { screen: "electric", name: "Pompa elektryczna", detail: electricOn ? "Sad górny, brak odczytu ciśnienia" : "Sad górny", ...pump(electricOn) },
    { screen: "offline", name: "Pompa spalinowa", detail: "Sad za drogą", value: "Brak łączności", icon: WifiOff, tone: "orange" },
  ];
  const valves = [valve(valveA, "Zawór A", "Jabłonie przy stawie"), valve(valveB, "Zawór B", "Grusze przy stawie")];
  const sensors: MapItem[] = [
    { screen: "wet", name: "Termometr suchy i mokry", detail: "Sad przy stawie, suchy 2,1°", value: "0,9°", icon: Thermometer, tone: "blue" },
    { screen: "soil", name: "Wilgotność gleby", detail: "Sad przy stawie", value: "31%", icon: Droplet, tone: "blue" },
    { screen: "pressure", name: "Ciśnienie", detail: "Sad przy stawie", value: gxOn ? "3,2 bar" : "0,0 bar", icon: Gauge, tone: "blue" },
    { screen: "temperature", name: "Temperatura", detail: "Sad górny", value: "1,4°", icon: Thermometer, tone: "blue" },
  ];
  const lists = { Pompy: pumps, Zawory: valves, Czujniki: sensors };
  const chip = (item: MapItem, text = item.value, warn = false) => (
    <button type="button" className={`farm-chip farm-${item.tone}`}
      aria-label={`${item.name}, ${item.detail}, ${item.value}`} onClick={() => go(item.screen)}>
      <Marker item={item} />{text}
      {warn && <TriangleAlert className="farm-warning" aria-hidden="true" />}
    </button>
  );
  return (
    <div className="farm-home">
      <Orchard contrast={contrast} />
      <div className="farm-head">
        <strong>Gospodarstwo</strong>
        <button type="button" aria-label="Dodaj urządzenie przez kod QR" onClick={() => go("qr")}><QrCode /></button>
        <button type="button" aria-label="Zwiększ kontrast mapy" aria-pressed={contrast} onClick={() => setContrast(!contrast)}><Layers /></button>
        <button type="button" aria-label="Ostrzeżenie o przymrozku" onClick={() => go("frost")}><Bell />{alerts && <i />}</button>
      </div>
      <button type="button" className="farm-frost" onClick={() => go("frost")}>
        <span className="farm-symbol farm-blue"><Snowflake aria-hidden="true" /></span>
        <span><b>Przymrozek dziś w nocy</b><small>Sad przy stawie i Sad górny, do −2°</small></span>
        <ChevronRight className="farm-next" aria-hidden="true" />
      </button>
      <div className="farm-plot farm-top">
        <button type="button" className="farm-title" onClick={() => go("electric")}>Sad górny</button>
        <div>{chip(pumps[1], electricOn ? "Pompa pracuje" : "Wyłączona", electricOn)}</div>
        <div>{chip({ ...sensors[1], value: "38%", detail: "Sad górny", screen: "electric" })}{chip(sensors[3])}</div>
      </div>
      <div className="farm-plot farm-road">
        <button type="button" className="farm-title" onClick={() => go("offline")}>Sad za drogą</button>
        <div>{chip(pumps[2])}</div>
      </div>
      <div className="farm-plot farm-pond">
        <button type="button" className="farm-title" onClick={() => go("field")}>Sad przy stawie</button>
        <div>{chip(pumps[0], gxOn ? "Pompa pracuje" : "Wyłączona")}{chip(sensors[2])}</div>
        <div>{chip(valves[0], "A " + valves[0].value.toLowerCase())}{chip(sensors[1])}</div>
        <div>{chip(sensors[0])}{chip(valves[1], "B " + valves[1].value.toLowerCase())}</div>
      </div>
      <div className="farm-sheet">
        <div className="farm-filter" role="group" aria-label="Co pokazać na liście">
          {(["Pompy", "Zawory", "Czujniki"] as const).map(name =>
            <button type="button" key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name}</button>
          )}
        </div>
        <div className={tab === "Czujniki" ? "farm-list farm-compact" : "farm-list"}>
          {lists[tab].map(item => (
            <button key={item.name + item.detail} type="button" className="farm-item" onClick={() => go(item.screen)}>
              <Marker item={item} />
              <span>
                <b>{item.name}</b>
                <small className={item.screen === "electric" && electricOn ? "farm-warning" : undefined}>
                  {item.screen === "electric" && electricOn && <TriangleAlert aria-hidden="true" />}{item.detail}
                </small>
              </span>
              <span className={`farm-reading farm-${item.tone}`}>{item.value}</span>
              <ChevronRight className="farm-next" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
