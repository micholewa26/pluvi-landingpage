import { Link } from "react-router-dom";
import Module from "../components/Module";
import Value from "../components/Value";
import AppDemo from "../components/AppDemo";
export default function System() {
  return <div className="pt-16"><div className="system-intro"><p className="section-kicker">SYSTEM PLUVI</p><h1 className="page-heading">Od startu pompy<br />do pomiarów w sadzie.</h1><p className="page-intro !mx-auto">Sterownik PLUVI 3.3 obsługuje motopompy GX i pompy elektryczne. Do pomiarów w sadzie możesz wybrać sam PLUVI Sensor.</p><Link to="/konfigurator" className="hero-primary mt-7">Skonfiguruj zestaw ↗</Link></div><Module /><Value /><AppDemo /></div>;
}
