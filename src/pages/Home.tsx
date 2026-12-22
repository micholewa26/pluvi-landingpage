import NightAlarm from "../components/NightAlarm";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Incubation from "../components/Incubation";
import { Catalog } from "../components/Applications";

export default function Home() {
  return <>
    <Hero />
    <Catalog />
    <NightAlarm />
    <HowItWorks />
    <Incubation />
  </>;
}
