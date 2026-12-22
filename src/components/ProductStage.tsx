import { useRef } from "react";
import { Expand, X } from "lucide-react";
import type { Model } from "../data/configurator";

const photos = {
  gx: ["gx", "Motopompa GX i sterownik PLUVI 3.3 zamocowany powyżej pompy"],
  electric: ["electric", "Sterownik PLUVI 3.3 połączony przewodem ze skrzynką elektryczną pompy"],
  sensor: ["sensor", "PLUVI Sensor z pojedynczą anteną na słupku w sadzie"],
  custom: ["controller", "Sterownik PLUVI 3.3 z dwiema antenami, przyciskiem i kontrolką"],
} as const;

export default function ProductStage({ model }: { model: Model }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [file, alt] = photos[model];
  const src = `${import.meta.env.BASE_URL}images/oferta/${file}.webp`;
  return (
    <figure className="kit-photo">
      <button type="button" className="kit-enlarge" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
        <img src={src} alt={alt} width={model === "gx" ? 1254 : 1448} height={model === "gx" ? 1254 : 1086} />
        <span><Expand size={18} aria-hidden="true" /><span className="sr-only">Powiększ zdjęcie</span></span>
      </button>
      <figcaption>Wizualizacja poglądowa. Montaż dopasujemy do Twojej instalacji.</figcaption>
      <dialog className="kit-zoom" ref={dialog} aria-label="Powiększone zdjęcie" onClick={e => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}>
        <img src={src} alt={alt} />
        <button type="button" aria-label="Zamknij zdjęcie" onClick={() => dialog.current?.close()}><X size={22} /></button>
      </dialog>
    </figure>
  );
}
