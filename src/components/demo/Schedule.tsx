import { useState } from "react";
import { Check, ChevronLeft, Minus, Plus } from "lucide-react";
import "./schedule.css";

export type Plan = {
  days: { start: number; duration: number; active: boolean }[];
  pump: boolean;
  valveA: boolean;
  valveB: boolean;
};

const weekdays = [
  ["Pon", "Poniedziałek"], ["Wt", "Wtorek"], ["Śr", "Środa"],
  ["Czw", "Czwartek"], ["Pt", "Piątek"], ["Sob", "Sobota"], ["Nd", "Niedziela"],
];
const devices = [["pump", "Pompa"], ["valveA", "Zawór A"], ["valveB", "Zawór B"]] as const;
export const initialPlan: Plan = {
  days: weekdays.map((_, index) => ({ start: 300, duration: 90, active: [0, 2, 3, 5].includes(index) })),
  pump: true, valveA: true, valveB: true,
};

function time(minutes: number) {
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}

function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours && `${hours} h`, rest && `${rest} min`].filter(Boolean).join(" ") || "0 min";
}

// W demonstracji jest niedziela wieczorem. Tydzień planu zaczyna się w poniedziałek.
export function nextWatering(plan: Plan): string {
  const index = plan.days.findIndex(day => day.active);
  if (index < 0 || !devices.some(([key]) => plan[key])) return "Brak planu";
  return `${index === 0 ? "Jutro" : weekdays[index][1]} ${time(plan.days[index].start)}`;
}

type Props = { plan: Plan; onSave: (plan: Plan) => void; back: () => void; backLabel: string };

export default function Schedule({ plan, onSave, back, backLabel }: Props) {
  const [draft, setDraft] = useState(plan);
  const [selected, setSelected] = useState(() => Math.max(0, plan.days.findIndex(day => day.active)));
  const [saved, setSaved] = useState(false);
  const current = draft.days[selected];
  const active = draft.days.filter(day => day.active);
  const hasDevice = devices.some(([key]) => draft[key]);
  const count = hasDevice ? active.length : 0;
  const starts = count === 1 ? "start" : count >= 2 && count <= 4 ? "starty" : "startów";
  const total = hasDevice ? active.reduce((sum, day) => sum + day.duration, 0) : 0;

  function update(patch: Partial<Plan>) {
    setSaved(false);
    setDraft({ ...draft, ...patch });
  }

  function editDay(index: number, patch: Partial<Plan["days"][number]>) {
    update({ days: draft.days.map((day, i) => i === index ? { ...day, ...patch } : day) });
  }

  function chooseDay(index: number) {
    const day = draft.days[index];
    if (!day.active || index === selected) editDay(index, { active: !day.active });
    setSelected(index);
  }

  return (
    <div className="pl-plan">
      <button type="button" className="pl-plan-back" onClick={back}>
        <ChevronLeft aria-hidden="true" />{backLabel}
      </button>
      <h3>Nawadnianie</h3>
      <p className="pl-plan-total">W tym tygodniu {count} {starts}, {duration(total)}</p>
      <div className="pl-plan-card pl-plan-devices" role="group" aria-label="Urządzenia do uruchomienia">
        <h4>Włącz</h4>
        <div>
          {devices.map(([key, name]) => (
            <button type="button" key={key} aria-pressed={draft[key]} onClick={() => update({ [key]: !draft[key] })}>
              {draft[key] && <Check aria-hidden="true" />}{name}
            </button>
          ))}
        </div>
      </div>
      <div className="pl-plan-card pl-plan-days" role="group" aria-label="Dni nawadniania">
        {draft.days.map((day, index) => (
          <button type="button" key={weekdays[index][0]} aria-pressed={day.active}
            aria-current={index === selected} onClick={() => chooseDay(index)}>
            <span>{weekdays[index][0]}</span>
            {day.active ? <>
              <strong>{time(day.start)}</strong><span>{duration(day.duration)}</span>
            </> : <span>Przerwa</span>}
          </button>
        ))}
      </div>
      <div className="pl-plan-card pl-plan-editor">
        <div>
          <strong>{weekdays[selected][1]}</strong>
          <button type="button" disabled={!current.active} aria-label="Zacznij pół godziny wcześniej"
            onClick={() => editDay(selected, { start: (current.start + 1410) % 1440 })}><Minus /></button>
          <b>{current.active ? time(current.start) : "Przerwa"}</b>
          <button type="button" disabled={!current.active} aria-label="Zacznij pół godziny później"
            onClick={() => editDay(selected, { start: (current.start + 30) % 1440 })}><Plus /></button>
        </div>
        <div>
          <span>Jak długo</span>
          <button type="button" disabled={!current.active || current.duration <= 30} aria-label="Skróć o pół godziny"
            onClick={() => editDay(selected, { duration: current.duration - 30 })}><Minus /></button>
          <b>{current.active ? duration(current.duration) : "—"}</b>
          <button type="button" disabled={!current.active || current.duration >= 1440} aria-label="Wydłuż o pół godziny"
            onClick={() => editDay(selected, { duration: current.duration + 30 })}><Plus /></button>
        </div>
      </div>
      <button type="button" className="pl-plan-save" disabled={!hasDevice}
        onClick={() => { onSave(draft); setSaved(true); }}>
        {saved && <Check aria-hidden="true" />}{saved ? "Plan zatwierdzony" : "Zatwierdź plan"}
      </button>
      <p className="pl-plan-feedback" role="status">
        {!hasDevice ? "Wybierz co najmniej jedno urządzenie."
          : saved ? "Plan zapisany tylko w tej demonstracji."
          : current.active ? "Wybierz ten sam dzień ponownie, aby ustawić przerwę."
          : "Wybierz ten dzień ponownie, aby włączyć podlewanie."}
      </p>
    </div>
  );
}
