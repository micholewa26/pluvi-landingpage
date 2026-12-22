import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { FilmProvider } from "../components/Film";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const titles: Record<string, string> = { "/": "Sterowanie pompami i pomiary w sadzie", "/o-nas": "O nas", "/system": "System PLUVI", "/aplikacja": "Aplikacja PLUVI · interaktywne demo", "/pompy": "Rozwiązania PLUVI", "/oferta": "Rozwiązania PLUVI", "/konfigurator": "Konfigurator zestawu", "/kontakt": "Kontakt" };
export default function SiteLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const route = pathname.replace(/\/+$/, "") || "/";
    if (route !== "/oferta" && route !== "/pompy") document.title = `${titles[route] ?? "Strona nie istnieje"} — PLUVI`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://pluvi.pl${route === "/pompy" ? "/oferta" : route}`);
  }, [pathname]);
  return <><Navbar /><main id="main-content"><FilmProvider><Outlet /></FilmProvider></main><Footer /></>;
}
