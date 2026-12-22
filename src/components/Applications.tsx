import { useRef, useState, useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowLeftRight, Check, Play, X } from "lucide-react";
import { useFilm } from "./Film";
import { pumpTypes, measurements, getBaseFeatures, type Measure } from "../data/configurator";

type Product = typeof pumpTypes[number];
export const productImage = (id: Product["id"] | "controller") => `${import.meta.env.BASE_URL}images/oferta/${id}.webp`;

const information = {
  gx: {
    title: "Motopompy spalinowe",
    text: "Włączaj i wyłączaj motopompę GX z telefonu. Sprawdzaj ciśnienie wody i poziom paliwa.",
    alt: "Motopompa GX w srebrnej ramie, nad nią sterownik PLUVI na osobnym słupku",
    addition: "Do zestawu możesz dodać PLUVI Sensor i mierzyć warunki w innym miejscu sadu.",
    use: "Motopompa typu GX",
    equipment: "Sterownik PLUVI 3.3, panel PV i zbiornik 25 l",
    reading: "Ciśnienie wody i poziom paliwa",
  },
  electric: {
    title: "Pompy elektryczne",
    text: "Sterownik łączymy ze skrzynką elektryczną pompy. Z telefonu obsłużysz też pompę głębinową i sprawdzisz ciśnienie wody.",
    alt: "Sterownik PLUVI 3.3 na słupku połączony przewodem ze skrzynką elektryczną pompy",
    addition: "Podaj model pompy i opisz jej skrzynkę elektryczną. Na tej podstawie dobierzemy sposób podłączenia sterownika.",
    use: "Pompa elektryczna, w tym głębinowa",
    equipment: "Sterownik PLUVI 3.3 podłączony do skrzynki elektrycznej pompy",
    reading: "Ciśnienie wody",
  },
  sensor: {
    title: "Pomiary w sadzie",
    text: "Mierz ciśnienie wody, temperaturę lub wilgotność gleby. Możesz też wybrać termometr suchy i mokry.",
    alt: "PLUVI Sensor na betonowym słupku pomiędzy kwitnącymi jabłoniami",
    addition: "PLUVI Sensor działa samodzielnie lub razem z PLUVI GX. Jeśli potrzebujesz kilku rodzajów pomiaru, w konfiguratorze możesz dobrać kolejne moduły.",
    use: "Punkt pomiarowy w sadzie lub w instalacji",
    equipment: "Osobny moduł pomiarowy, samodzielnie lub z GX",
    reading: "Ciśnienie wody, temperatura, termometr suchy i mokry lub wilgotność gleby",
  },
};
const explanations: Record<Measure, string> = {
  soil: "Sprawdzaj wilgotność gleby w strefie korzeni, żeby zdecydować, kiedy zacząć podlewanie.",
  pressure: "Sprawdzaj ciśnienie w wybranym punkcie instalacji nawadniającej.",
  temperature: "Śledź zmiany temperatury w wybranej kwaterze sadu.",
  "dry-wet": "Odczytuj temperaturę z termometru suchego i mokrego w tym samym miejscu. Oba wskazania pomagają ocenić warunki podczas przymrozku.",
};
function Compare() {
  const dialog = useRef<HTMLDialogElement>(null);
  const rows = [
    ["Zastosowanie", ...pumpTypes.map(p => information[p.id].use)],
    ["Urządzenia", ...pumpTypes.map(p => information[p.id].equipment)],
    ["Sterowanie pompą", "Start i stop", "Start i stop", "Tylko pomiary"],
    ["Pomiary", ...pumpTypes.map(p => information[p.id].reading)],
  ];
  return <>
    <button className="pv-compare" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      <ArrowLeftRight size={18}/> Porównaj<span> rozwiązania</span>
    </button>
    <dialog className="pv-dialog" ref={dialog} aria-labelledby="pv-comparison" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div>
        <div className="pv-row"><h2 id="pv-comparison">Porównanie rozwiązań</h2>
          <button type="button" aria-label="Zamknij porównanie" onClick={() => dialog.current?.close()}><X size={21}/></button>
        </div>
        <table><thead><tr><th scope="col">Rozwiązanie</th>{pumpTypes.map(p => <th scope="col" key={p.id}>{p.name}</th>)}</tr></thead>
          <tbody>{rows.map(([title, ...cells]) => <tr key={title}><th scope="row">{title}</th>
            {cells.map((cell, i) => <td key={i}>{cell}</td>)}</tr>)}
            <tr><th scope="row">Konfigurator</th>{pumpTypes.map(p => <td key={p.id}>
              <Link to={"/konfigurator?model=" + p.id} aria-label={"Wybierz " + p.name} className="pv-textlink" onClick={() => dialog.current?.close()}>Wybierz <ArrowUpRight size={15}/></Link>
            </td>)}</tr>
          </tbody>
        </table>
      </div>
    </dialog>
  </>;
}
export function Catalog({ page = false }: { page?: boolean }) {
  const H = page ? "h1" : "h2";
  return <section className={"container mx-auto px-4 lg:px-8 pv-catalog" + (page ? " pv-listing" : "")} id="overview" aria-labelledby="pv-solutions">
    <p className="section-kicker">STEROWANIE I POMIARY W SADZIE</p>
    <div className="pv-row">
      <H id="pv-solutions">Rozwiązania PLUVI</H>
      <Compare />
    </div>
    <div className="pv-cards">{pumpTypes.map(p => {
      const info = information[p.id];
      return <article className={"pv-card pv-card-" + p.id} key={p.id}>
        <Link className="pv-main-link" to={"/oferta?produkt=" + p.id}>
          <div className="pv-card-header"><h3>{p.name}</h3><span><ArrowUpRight size={21} /></span></div>
          <div className="pv-photo"><img src={productImage(p.id)} alt={info.alt} loading={page ? "eager" : "lazy"} decoding="async"/></div>
          <div className="pv-caption"><p.icon size={17} />{info.title}</div>
          <p className="pv-descr">{info.text}</p>
        </Link>
        <Link className="pv-textlink" to={"/konfigurator?model=" + p.id}>Dobierz {p.name} <ArrowRight size={17} /></Link>
      </article>;
    })}</div>
    <div className="pv-other">Masz inne urządzenie? <Link to="/konfigurator?model=custom" className="pv-textlink">Zapytaj o indywidualne podłączenie <ArrowUpRight size={16}/></Link></div>
  </section>;
}
function ProductDetail({ product }: {product: Product}) {
  const { id, name } = product;
  const { openFilm } = useFilm();
  const [measure, setMeasure] = useState<Measure>("pressure");
  const info = information[id];
  const sensor = id === "sensor";
  return <section className="container mx-auto px-4 lg:px-8 pv-detail">
    <Link to="/oferta" className="pv-back"><ArrowLeft size={17}/> Wszystkie rozwiązania</Link>
    <div className="pv-detail-grid">
      <figure className={"pv-detail-" + id}>
        <img src={productImage(id)} alt={info.alt}/>
        <figcaption className="detail-media">
          <button type="button" className="pv-textlink" aria-haspopup="dialog" onClick={() => openFilm(id)}>
            <Play size={16} fill="currentColor" aria-hidden="true"/> Zobacz {name} w filmie
          </button>
          <span>Wizualizacja instalacji</span>
        </figcaption>
      </figure>
      <div>
        <p className="pv-caption"><product.icon size={18}/>{info.title}</p>
        <h1>{name}</h1>
        <p className="pv-lead">{info.text}</p>
        {sensor ? <fieldset className="pv-options"><legend>Wybierz rodzaj pomiaru</legend>
          {measurements.map(item => <label key={item.id}>
            <input type="radio" name="measurement" checked={measure === item.id} onChange={() => setMeasure(item.id)}/>
            {item.title}
          </label>)}
          <p aria-live="polite">{explanations[measure]}</p>
        </fieldset> : <ul>{getBaseFeatures(id).map(f => <li key={f}><Check size={17}/>{f}</li>)}</ul>}
        <p className="pv-descr">{info.addition}</p>
        <div className="pv-actions"><Link className="pv-btn pv-dark" to={"/konfigurator?model=" + id + (sensor ? "&measure=" + measure : "")}>
          {sensor ? "Wybierz sam Sensor" : "Skonfiguruj zestaw"} <ArrowUpRight size={18}/></Link>
          {sensor ? <Link className="pv-textlink" to={"/konfigurator?model=gx&measure=" + measure}>Połącz z GX <ArrowRight size={16}/></Link> :
            <Link className="pv-textlink" to={"/kontakt?model=" + id}>Zapytaj o ofertę <ArrowRight size={16}/></Link>}
        </div>
      </div>
    </div>
  </section>;
}
export default function Applications() {
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const product = pumpTypes.find(item => params.get("produkt") === item.id);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = (product?.name || "Rozwiązania PLUVI") + " – Sterowanie i pomiary w sadzie";
  }, [product, pathname]);
  return product ? <ProductDetail key={product.id} product={product}/> : <Catalog page/>;
}
