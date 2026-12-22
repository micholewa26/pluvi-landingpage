import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Check, Plus, RotateCcw } from "lucide-react";
import {
  configurationParams, getBaseFeatures, measurements, pumpTypes, readConfiguration,
  type Configuration, type Measure,
} from "../data/configurator";
import ProductStage from "../components/ProductStage";
import "../configurator.css";

export default function Configurator() {
  const [params, setParams] = useSearchParams();
  const config = readConfiguration(params);
  const { pump, modules, withSensor } = config;
  const model = pump.id;
  const hasPump = model === "gx" || model === "electric";
  const contactParams = configurationParams({ ...config, device: config.device.trim() });

  function update(changes: Partial<Configuration>) {
    setParams(configurationParams({ ...config, ...changes }), { replace: true });
  }

  function toggleModule(id: Measure, checked: boolean) {
    update({ modules: measurements.filter(option =>
      option.id === id ? checked : modules.includes(option)
    ) });
  }

  return (
    <section className="kit">
      <div className="kit-shell">
        <p className="kit-kicker">Konfigurator PLUVI</p>
        <h1>Dobierz swój zestaw</h1>
        <fieldset className="kit-models">
          <legend className="sr-only">Wybierz rozwiązanie</legend>
          {pumpTypes.map(product => (
            <label key={product.id} className={model === product.id ? "is-current" : ""}>
              <input className="sr-only" type="radio" name="model" value={product.id}
                checked={model === product.id} onChange={() => update({
                  pump: product, device: "", withSensor: product.id === "sensor" || modules.length > 0,
                })} />
              <product.icon size={23} aria-hidden="true" />
              <span><strong>{product.name}</strong><small>{product.kind}</small></span>
            </label>
          ))}
        </fieldset>

        <div className="kit-workspace">
          <div className="kit-media">
            <ProductStage model={model} />
            {model !== "custom" && <Link className="kit-custom" to="/konfigurator?model=custom">
              Inne urządzenie? Zapytaj o integrację <ArrowUpRight size={15} aria-hidden="true" />
            </Link>}
          </div>
          <div className="kit-panel">
            <h2>{pump.name}</h2>
            <p className="kit-lead">{pump.description}</p>
            {model === "custom" && <label className="kit-description">
              Model lub opis urządzenia (opcjonalnie)
              <input placeholder="Co chcesz podłączyć?" maxLength={160} value={config.device}
                onChange={e => update({ device: e.target.value })} />
            </label>}

            {hasPump && <div className="kit-group">
              <h3>W zestawie</h3>
              <ul>
                {getBaseFeatures(model).map(feature => (
                  <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
                ))}
              </ul>
            </div>}

            {hasPump && <div className="kit-group">
              <label className="kit-choice kit-sensor">
                <input type="checkbox" checked={withSensor}
                  onChange={e => update({ withSensor: e.target.checked, modules: [] })} />
                <span>
                  <strong>{model === "gx" ? "Dodaj PLUVI Sensor do GX" : "Zapytaj też o PLUVI Sensor"}</strong>
                  <small>{model === "gx"
                    ? "Pomiary w wybranym miejscu sadu"
                    : "Samodzielne moduły do pomiarów w sadzie, niezależne od pompy"}</small>
                </span>
                <img src={`${import.meta.env.BASE_URL}images/oferta/sensor.webp`} alt="" loading="lazy" />
              </label>
            </div>}

            {withSensor && <fieldset className="kit-group" aria-describedby="kit-variants">
              <legend>Warianty PLUVI Sensor</legend>
              <p id="kit-variants">Możesz wybrać kilka wariantów. Każdy z nich to osobny moduł.</p>
              {measurements.map(option => (
                <label key={option.id} className="kit-choice">
                  <input type="checkbox" name="measure" value={option.id} checked={modules.includes(option)}
                    onChange={e => toggleModule(option.id, e.target.checked)} />
                  <span><strong>{option.title}</strong><small>{option.description}</small></span>
                </label>
              ))}
            </fieldset>}

            {model === "sensor" && <button className="kit-add" type="button" onClick={() => update({ pump: pumpTypes[0] })}>
              <Plus size={16} aria-hidden="true" />Połącz z PLUVI GX
            </button>}

            <div className="kit-group kit-summary" aria-live="polite">
              <h3>Twój wybór</h3>
              <p>{pump.name}{model === "gx" && withSensor && " + PLUVI Sensor"}</p>
              {model === "electric" && withSensor && <small>Osobna wycena PLUVI Sensor</small>}
              {withSensor && !modules.length && <small>Wariant PLUVI Sensor dobierzemy razem z Tobą.</small>}
              {modules.map(option => <small key={option.id}>PLUVI Sensor · {option.title}</small>)}
            </div>
            <Link to={`/kontakt?${contactParams.toString()}`} className="kit-cta">
              {model === "custom" ? "Zapytaj o integrację" : "Zapytaj o ofertę"} <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            <button type="button" className="kit-reset" onClick={() => setParams({}, { replace: true })}>
              <RotateCcw size={14} aria-hidden="true" />Zacznij od nowa
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
