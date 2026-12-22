import { useState } from "react";
import { Check, Flashlight, QrCode, X } from "lucide-react";
import "./add-device.css";

export default function AddDevice({ close }: { close: () => void }) {
  const [done, setDone] = useState(false);
  const [light, setLight] = useState(false);
  const [name, setName] = useState("PLUVI Sensor");
  const [field, setField] = useState("Sad przy stawie");
  return <div className="pl-scan">
    <button className="pl-scan-close" type="button" aria-label="Wróć do mapy" onClick={close}><X size={18}/></button>
    {done ? <>
      <h3>Dodano</h3>
      <div className="pl-confirm" role="status"><Check /> <p>PLUVI Sensor działa w lokalizacji „{field}”.</p></div>
      <div className="pl-scan-details">
        <label>Nazwa <input value={name} onChange={event => setName(event.target.value)} maxLength={26} /></label>
        <label>Sad <select value={field} onChange={event => setField(event.target.value)}>
          <option>Sad przy stawie</option><option>Sad górny</option><option>Sad za drogą</option>
        </select></label>
      </div>
      <p>To przykładowa konfiguracja urządzenia. Zmiany dotyczą tylko tej symulacji.</p>
      <button className="pl-scan-back" type="button" onClick={close}>Gotowe</button>
      <button type="button" className="pl-scan-again" onClick={() => setDone(false)}>Zeskanuj następne</button>
    </> : <>
      <h3>Zeskanuj kod QR</h3>
      <button type="button" onClick={() => setDone(true)} className={"pl-scan-camera" + (light ? " lit" : "")}
        aria-label="Zasymuluj zeskanowanie kodu QR">
        <span className="pl-scan-frame"><i/><i/><i/><i/>
          <QrCode strokeWidth={1.2} aria-hidden="true"/>
        </span>
        <small>Dotknij, aby zasymulować skanowanie</small>
      </button>
      <p>Kod znajdziesz na obudowie urządzenia. Zeskanuj go, żeby dodać PLUVI Sensor do aplikacji.</p>
      <button className="pl-lamp" type="button" aria-pressed={light} onClick={() => setLight(!light)}><Flashlight size={17} /> Latarka</button>
    </>}
  </div>;
}
