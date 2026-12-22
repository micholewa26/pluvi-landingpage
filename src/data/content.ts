import {
  Activity,
  CalendarCheck,
  Layers,
  MapPin,
  ShieldCheck,
  Smartphone,
  UserCheck,
  type LucideIcon,
} from "lucide-react";


export const navLinks = [
  { label: "Start", href: "/" },
  { label: "O nas", href: "/o-nas" },
  { label: "System", href: "/system" },
  { label: "Aplikacja", href: "/aplikacja" },
  { label: "Oferta", href: "/oferta" },
  { label: "Konfigurator", href: "/konfigurator" },
  { label: "Kontakt", href: "/kontakt" },
];

export const hero = {
  badge: "Technologia dla sadowników",
  titleLines: ["Chroń plony", "Nawadniaj mądrze", "Śpij spokojnie"],
  titleGradient: "Oszczędzaj czas i pieniądze",
  description1:
    "System ochrony antyprzymrozkowej i nawadniania w sadownictwie rozproszonym zawsze pod ręką!",
  description2:
    "Steruj pompą z telefonu i sprawdzaj ciśnienie wody. Jeśli podczas przymrozku pompa stanie, PLUVI obudzi Cię alarmem.",
  cta: "Dobierz swój zestaw",
};

export const valueSection = {
  heading: "Dlaczego nasz ",
  headingGradient: "system?",
  sub: "Zaprojektowany od podstaw z myślą o elastyczności i niezawodności w wymagającym środowisku sadowniczym.",
};

export const valueCards: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Activity,
    title: "Nadzór pracy urządzenia",
    desc: "Sprawdzaj pracę pompy i ciśnienie wody. Z PLUVI Sensor odczytasz też temperaturę w sadzie lub wilgotność gleby.",
  },
  {
    icon: Layers,
    title: "Jeden sterownik do obu typów pomp",
    desc: "PLUVI 3.3 obsługuje motopompy GX i pompy elektryczne, w tym głębinowe.",
  },
  {
    icon: Smartphone,
    title: "Intuicyjna aplikacja",
    desc: "Uruchamiaj i zatrzymuj pompę, odczytuj pomiary i odbieraj alarmy z poziomu aplikacji połączonej ze sterownikiem PLUVI.",
  },
  {
    icon: ShieldCheck,
    title: "Dopasowanie do instalacji",
    desc: "Sposób podłączenia i zakres pomiarów dopasowujemy do urządzenia oraz warunków w gospodarstwie.",
  },
];

export const moduleSection = {
  sub: "Steruj pompą przy studni i sprawdzaj warunki w wybranej kwaterze sadu.",
  controller: "Sterownik PLUVI 3.3 uruchamia i zatrzymuje pompę oraz mierzy ciśnienie wody. W zestawie GX sprawdzisz też poziom paliwa w zbiorniku. W wersji Electric sterownik łączymy przewodem ze skrzynką elektryczną pompy.",
  sensor: "PLUVI Sensor działa samodzielnie lub z PLUVI GX. Możesz zamontować go na osobnym słupku, na przykład w kwaterze, w której najwcześniej pojawia się przymrozek. Dobierz moduł do rodzaju pomiaru.",
};

export const contactSection = {
  sub: "Dobierz PLUVI do swojego gospodarstwa. Opisz swoją instalację lub napisz, co chcesz mierzyć. Ustalimy z Tobą zakres zestawu i przygotujemy ofertę.",
  benefits: [
    { icon: CalendarCheck, text: "Omówienie potrzeb Twojej instalacji" },
    { icon: UserCheck, text: "Kontakt bezpośrednio z zespołem PLUVI" },
    { icon: MapPin, text: "Dobór zestawu do Twojego gospodarstwa" },
  ] as { icon: LucideIcon; text: string }[],
  responseNote: "Odpowiadamy na zapytania w terminie do 3 dni roboczych.",
};

export const company = {
  name: "PLUVI sp. z o.o.",
  email: "kontakt@pluvi.pl",
  phone: "+48 570 434 056",
  address: "Tomasza Zana 43, lok. 2.1, 20-601 Lublin",
  footerDesc:
    "PLUVI sp. z o.o. — Sterowanie pompami i pomiary dla sadownictwa. Dobieramy zestawy do urządzeń i potrzeb Twojego gospodarstwa.",
  nip: "9462763369",
  krs: "0001220603",
};

export const incubation = {
  heading: "PLUVI — absolwent Unicorn Hub 2.0",
  description: "Ukończyliśmy program inkubacji Platformy Startowej Unicorn Hub – Edycja II.",
  award: "Nagroda Publiczności",
  event: "Demo Day #5 · 19 czerwca 2026 · Warszawa",
  awardDescription: "Podczas finału V rundy inkubacji PLUVI otrzymało Nagrodę Publiczności.",
  reportUrl: "https://edycja2.unicornhub.pl/2026/06/21/zobacz-co-dzialo-sie-na-demo-day/",
  funding: "PLUVI uczestniczyło w projekcie „Platforma Startowa Unicorn Hub – Edycja II”, współfinansowanym ze środków Unii Europejskiej w ramach programu Fundusze Europejskie dla Polski Wschodniej 2021–2027, Priorytet FEPW.01 Przedsiębiorczość i Innowacje, Działanie FEPW.01.01 Platformy startowe dla nowych pomysłów, Komponent I: Inkubacja – rozwój nowego pomysłu biznesowego.",
};
