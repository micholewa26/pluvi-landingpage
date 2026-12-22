import { ChevronLeft, ChevronRight, CircleAlert, Droplets, Gauge, Play, Snowflake, Square, Unplug } from "lucide-react";
import { nextWatering, type Plan } from "./Schedule";
import type { Screen } from "./types";
import "./orchard.css";

type BaseProps = {
  go: (screen: Screen) => void;
  back: () => void;
  backLabel: string;
  plan: Plan;
  restarted: boolean;
};

function Back({ back, backLabel }: Pick<BaseProps, "back" | "backLabel">) {
  return <button type="button" className="orch-back" onClick={back}><ChevronLeft/>{backLabel}</button>;
}

function PumpStatus({ on }: { on: boolean }) {
  return <span className={"orch-icon" + (on ? "" : " stopped")}>
    {on ? <Play fill="currentColor" /> : <Square fill="currentColor" />}
  </span>;
}

function runtime(restarted: boolean) {
  return restarted ? "Uruchomiona przed chwilą" : "Pracuje od 42 min";
}

type PumpProps = BaseProps & {
  alarm: boolean;
  screen: "gx" | "electric" | "offline"; on: boolean; toggle: () => void;
};

export function Pump({ alarm, screen, on, toggle, go, back, backLabel, plan, restarted }: PumpProps) {
  const gx = screen === "gx";
  const offline = screen === "offline";
  const pressure = on ? "3,2" : "0,0";
  const metrics = [
    ["Ciśnienie", pressure, "bar"], ["Paliwo", "64", "%"],
    ["Obroty", on ? "3100" : "0", "obr./min"], ["Akumulator", "12,8", "V"],
  ];
  return <div className="orch-view">
    <Back back={back} backLabel={backLabel}/>
    <h3>Pompa</h3>
    <p>{gx ? "Spalinowa, Honda GX" : offline ? "Spalinowa, Sad za drogą" : "Elektryczna, Sad górny"}</p>
    {offline ? <div className="orch-tile orch-status offline">
      <strong><Unplug/>Brak łączności</strong>
      <p>Stan pompy jest nieznany. Sterowanie będzie dostępne po odzyskaniu połączenia.</p>
      <button className="orch-action" onClick={() => go("farm")}>Wróć do mapy</button>
    </div> : <>
      <div className="orch-tile orch-status">
        <strong role="status" className={on ? "" : "stopped"}>{on ? "Pracuje" : "Zatrzymana"}</strong>
        <p>{on ? (gx && !restarted ? "Start potwierdzony, pracuje od 42 min" : "Start potwierdzony") : alarm ? "03:00 · Alarm w sadzie przy stawie" : "Zatrzymanie potwierdzone"}</p>
        <button type="button" onClick={toggle} className={"orch-action" + (on ? " dark" : "")}>
          {on ? <Square fill="currentColor"/> : <Play fill="currentColor"/>}{on ? "Zatrzymaj" : "Uruchom"}
        </button>
      </div>
      {gx ? <>
        <dl className="orch-tile orch-metrics">
          {metrics.map(([label, value, unit]) => <div key={label}>
            <dt>{label}</dt><dd>{value}<small>{unit}</small></dd>
          </div>)}
        </dl>
        <h4>Pompa korzysta z</h4>
        <div className="orch-tile">
          <button className="orch-line" onClick={() => go("pressure")}>
            <span>Ciśnienie<small>Czujnik podłączony do pompy</small></span><b>{pressure} bar</b><ChevronRight/>
          </button>
          <button className="orch-line" onClick={() => go("wet")}>
            <span>Temperatura<small>Termometr suchy i mokry w sadzie</small></span><b>0,9°</b><ChevronRight/>
          </button>
        </div>
        <h4>Co włącza tę pompę</h4>
        <div className="orch-tile">
          <button className="orch-line" onClick={() => go("schedule")}>
            <span>Nawadnianie wg godzin</span><em>{plan.pump ? nextWatering(plan) : "Poza planem"}</em><ChevronRight/>
          </button>
        </div>
      </> : <>
        <div className="orch-tile">
          <div className="orch-line"><span>PLUVI Electric<small>Podłączenie do skrzynki elektrycznej</small></span></div>
          <div className="orch-line orch-warning"><CircleAlert/><span>Brak odczytu ciśnienia</span></div>
        </div>
        <h4>PLUVI Sensor w Sadzie górnym</h4>
        <div className="orch-tile">
          <button className="orch-line" onClick={() => go("temperature")}><span>Temperatura</span><b>1,4°</b><ChevronRight/></button>
          <div className="orch-line"><span>Wilgotność gleby</span><b>38%</b></div>
        </div>
      </>}
    </>}
  </div>;
}

type OrchardProps = BaseProps & {
  gxOn: boolean; valveA: boolean; valveB: boolean;
  setValveA: (open: boolean) => void; setValveB: (open: boolean) => void;
  alerts: boolean; threshold: number;
};

export default function Orchard(props: OrchardProps) {
  const { go, gxOn, restarted, valveA, valveB, alerts, threshold, plan } = props;
  const valves = [
    { name:"A", crop:"jabłonie", open:valveA, set:props.setValveA },
    { name:"B", crop:"grusze", open:valveB, set:props.setValveB },
  ];
  const state = valveA && valveB ? "oba zawory otwarte" : valveA ? "zawór A otwarty" : valveB ? "zawór B otwarty" : "zawory zamknięte";
  const measures = [
    { screen:"wet", title:"Mokry termometr", value:"0,9°", unit:"", trend:"Spada", path:"M0 2L8 3L14 6L23 9" },
    { screen:"soil", title:"Gleba", value:"31", unit:"%", trend:"Rośnie", path:"M0 9L10 7L15 5L23 2" },
    { screen:"pressure", title:"Ciśnienie", value:gxOn ? "3,2" : "0,0", unit:"bar", trend:gxOn ? "Stabilne" : "Postój", path:"M0 5L5 4L11 6L17 4L23 5" },
  ] as const;
  return <div className="orch-view">
    <Back back={props.back} backLabel={props.backLabel}/>
    <h3>Sad przy stawie</h3>
    <p aria-live="polite">Pompa {gxOn ? "pracuje" : "zatrzymana"}, {state}.</p>
    <div className="orch-plot">
      <div aria-hidden="true" className="orch-pond" />
      <div className="orch-parcel" aria-hidden="true"><PumpStatus on={gxOn}/>
        {valves.map(v => <span key={v.name} data-on={v.open}>{v.name}</span>)}
        <i/><i/><i/>
      </div>
      <button className="orch-line" onClick={() => go("frost")}><span className="orch-icon"><Snowflake/></span>
        <span>Przymrozek dziś w nocy, do −2°</span><ChevronRight/>
      </button>
    </div>
    <div className="orch-values">
      {measures.map(item => <button key={item.screen} className="orch-tile" onClick={() => go(item.screen)}>
        <small>{item.title}</small><strong>{item.value}<small>{item.unit}</small></strong>
        <span><svg viewBox="0 0 24 11" aria-hidden="true"><path d={item.path} fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>{item.trend}</span>
      </button>)}
    </div>
    <button className="orch-line orch-tile" onClick={() => go("gx")}>
      <PumpStatus on={gxOn}/><span>Pompa<small>{gxOn ? runtime(restarted) : "Zatrzymana"}</small></span><b>Steruj</b><ChevronRight/>
    </button>
    <div className="orch-valves">
      {valves.map(v => <div key={v.name} className="orch-tile">
        <span className="orch-valve">{v.open ? <Droplets/> : <Gauge/>}Zawór {v.name}, {v.crop}</span>
        <small>{v.open ? "Otwarty" : "Zamknięty"}</small>
        <button className={"orch-action" + (v.open ? " dark" : "")} onClick={() => v.set(!v.open)}
          aria-label={(v.open ? "Zamknij" : "Otwórz") + " zawór " + v.name}>{v.open ? "Zamknij" : "Otwórz"}</button>
      </div>)}
    </div>
    <h4>Co dalej</h4>
    <div className="orch-tile">
      <button className="orch-line" onClick={() => go("frost")}>
        <em>Dziś w nocy</em><span>Przymrozek do −2°<small>{alerts ? "Próg ostrzeżenia " + threshold.toFixed(1).replace(".", ",") + "°" : "Ostrzeżenie wyłączone"}</small></span><ChevronRight/>
      </button>
      <button className="orch-line" onClick={() => go("schedule")}>
        <em>{nextWatering(plan)}</em><span>Nawadnianie wg godzin</span><ChevronRight/>
      </button>
    </div>
  </div>;
}
