import { Cog, Droplets, Radio, Zap } from "lucide-react";

export const pumpTypes = [
  {
    id: "gx", name: "PLUVI GX", kind: "Motopompy spalinowe GX", icon: Droplets,
    description: "Uruchamiaj i zatrzymuj motopompę z telefonu. Sprawdzaj ciśnienie wody i poziom paliwa.",
  },
  {
    id: "electric", name: "PLUVI Electric", kind: "Pompy elektryczne", icon: Zap,
    description: "Sterownik PLUVI 3.3 łączymy ze skrzynką elektryczną pompy. Z telefonu możesz włączać i wyłączać pompę, także głębinową.",
  },
  {
    id: "sensor", name: "PLUVI Sensor", kind: "Pomiary w sadzie", icon: Radio,
    description: "PLUVI Sensor może działać samodzielnie lub razem z PLUVI GX. Wybierz, co chcesz mierzyć w sadzie.",
  },
] as const;

const custom = {
  id: "custom", name: "Indywidualna integracja", kind: "Inne urządzenie", icon: Cog,
  description: "Opisz swój sprzęt i sposób, w jaki chcesz nim sterować. Sprawdzimy możliwości podłączenia.",
} as const;

export const measurements = [
  { id: "pressure", title: "Ciśnienie wody", description: "Pomiar w wybranym punkcie instalacji" },
  { id: "temperature", title: "Temperatura", description: "Odczyt temperatury w wybranej kwaterze" },
  { id: "dry-wet", title: "Termometr suchy i mokry", description: "Temperatura sucha i mokra w jednym module" },
  { id: "soil", title: "Wilgotność gleby", description: "Pomiar wilgotności w strefie korzeni" },
] as const;

export type Model = typeof pumpTypes[number]["id"] | "custom";
export type Measure = typeof measurements[number]["id"];

export function isCombustion(model: string) {
  return model === "gx" || model === "gx160" || model === "gx270";
}

function findProduct(model: string | null) {
  if (model === "custom") return custom;
  if (model && isCombustion(model)) return pumpTypes[0];
  return pumpTypes.find(product => product.id === model);
}

export function getBaseFeatures(model: string) {
  if (model === "custom") return ["Sterownik PLUVI 3.3", "Indywidualny dobór podłączenia"];
  if (model === "sensor") return ["Samodzielny moduł pomiarowy PLUVI Sensor"];
  const controller = ["Sterownik PLUVI 3.3", "Zdalny start i stop pompy", "Czujnik ciśnienia wody"];
  return isCombustion(model)
    ? [...controller, "Zbiornik 25 l z pomiarem poziomu paliwa", "Panel PV 30 × 30 cm do ładowania akumulatora", "Regulator ładowania w sterowniku"]
    : [...controller, "Podłączenie sterownika do skrzynki elektrycznej pompy"];
}

export function readConfiguration(params: URLSearchParams) {
  const pump = findProduct(params.get("model")) ?? pumpTypes[0];
  const requested = new Set(params.getAll("measure"));
  // Starsze odnośniki oznaczały termometr suchy i mokry parametrem temperature=1.
  if (params.get("temperature") === "1") requested.add("dry-wet");
  if (params.get("soil") === "1") requested.add("soil");
  const modules = pump.id === "custom" ? [] : measurements.filter(option => requested.has(option.id));
  return {
    pump,
    modules,
    withSensor: pump.id !== "custom" && (pump.id === "sensor" || modules.length > 0 || params.get("sensor") === "1"),
    device: pump.id === "custom" ? (params.get("device") ?? "").slice(0, 160) : "",
  };
}

export type Configuration = ReturnType<typeof readConfiguration>;

export function configurationParams(config: Configuration) {
  const params = new URLSearchParams({ model: config.pump.id });
  if (config.withSensor && config.pump.id !== "custom") {
    if (!config.modules.length && config.pump.id !== "sensor") params.set("sensor", "1");
    config.modules.forEach(option => params.append("measure", option.id));
  }
  if (config.device) params.set("device", config.device);
  return params;
}

export function configurationMessage(params: URLSearchParams) {
  if (!findProduct(params.get("model"))) return "";
  const c = readConfiguration(params);
  const model = c.pump.id;
  if (model === "custom") {
    return [
      "Proszę o kontakt w sprawie integracji sterownika PLUVI 3.3.",
      `Moje urządzenie – ${c.device.trim() || "do ustalenia"}.`,
    ].join("\n");
  }
  const lines = model === "sensor" ? ["Proszę o ofertę na PLUVI Sensor do samodzielnych pomiarów."] : [
    `Proszę o ofertę na ${c.pump.name}.`,
    ...getBaseFeatures(model).map(item => `• ${item}`),
  ];
  if (c.withSensor) {
    if (model === "gx") lines.push("Proszę uwzględnić PLUVI Sensor w zestawie z GX.");
    if (model === "electric") lines.push("Proszę też o osobną wycenę PLUVI Sensor do niezależnych pomiarów.");
    if (!c.modules.length) lines.push("Proszę o pomoc w doborze wariantu pomiarowego.");
    c.modules.forEach(option => lines.push(`• PLUVI Sensor – ${option.title.toLowerCase()}`));
  }
  return lines.join("\n");
}
