import { type PointerEvent, memo, useEffect, useMemo, useRef, useState } from "react";
import { departements } from "../assets/data/departements";
import {
  type Zone,
  departementsPrincipaux,
  departementsSecondaires,
  zoneDe,
} from "../assets/data/zones";

type Contours = typeof import("../assets/data/contours");

const reponses: Record<Zone, string> = {
  principale: "Zone principale : Laurent y intervient régulièrement.",
  secondaire: "Zone secondaire : Laurent y intervient selon le projet.",
  hors: "Hors de la zone habituelle. Appelez Laurent pour en discuter.",
};
const etiquettes: Record<Zone, string> = {
  principale: "zone principale",
  secondaire: "zone secondaire",
  hors: "hors zone",
};

const enPhrase = (deps: typeof departements) => {
  const noms = deps.map(([code, nom]) => `${nom} (${code})`);
  return `${noms.slice(0, -1).join(", ")} et ${noms[noms.length - 1]}`;
};
const nomDe = (code: string) => departements.find(([c]) => c === code)?.[1];

/** Tracés des départements. Isolé pour ne pas être recalculé à chaque mouvement de souris. */
const Departements = memo(function Departements({ map, selected }: { map: Contours; selected: string }) {
  const codes = Object.keys(map.contours);
  return (
    <>
      {codes.map((code) => (
        <path key={code} data-code={code} className={zoneDe(code)} d={map.contours[code][0]} />
      ))}
      {selected && <path className="choisi" d={map.contours[selected][0]} />}
      {codes
        .filter((code) => zoneDe(code) !== "hors")
        .map((code) => (
          <text key={code} className={zoneDe(code)} x={map.contours[code][1]} y={map.contours[code][2]}>
            {code}
          </text>
        ))}
    </>
  );
});

/** Carte de France des zones d'intervention, avec le choix du département dans une liste. */
export default function ServiceMap() {
  const [selected, setSelected] = useState("");
  const [map, setMap] = useState<Contours | null>(null);
  const [zoom, setZoom] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ code: string; x: number; y: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Tracés chargés après la page. En cas d'échec, la liste et le texte restent utilisables.
  useEffect(() => {
    import("../assets/data/contours").then(setMap, () => {});
  }, []);

  const toggleZoom = () => {
    const svg = svgRef.current;
    if (zoom || !svg || !map) return setZoom(null);
    const boxes = [...svg.querySelectorAll<SVGPathElement>("path.principale, path.secondaire")].map(
      (path) => path.getBBox(),
    );
    const left = Math.min(...boxes.map((b) => b.x));
    const top = Math.min(...boxes.map((b) => b.y));
    const right = Math.max(...boxes.map((b) => b.x + b.width));
    const bottom = Math.max(...boxes.map((b) => b.y + b.height));
    const scale = Math.min(map.LARGEUR / (right - left), map.HAUTEUR / (bottom - top)) / 1.06;
    const x = map.LARGEUR / 2 - ((left + right) / 2) * scale;
    const y = map.HAUTEUR / 2 - ((top + bottom) / 2) * scale;
    setZoom(`translate(${x}px, ${y}px) scale(${scale})`);
  };

  const codeAt = (target: EventTarget) => (target as SVGElement).dataset.code;
  const moveTooltip = (event: PointerEvent<SVGSVGElement>) => {
    const code = event.pointerType === "mouse" ? codeAt(event.target) : undefined;
    if (!code) return setTooltip(null);
    const box = event.currentTarget.parentElement!.getBoundingClientRect();
    const x = Math.max(110, Math.min(box.width - 110, event.clientX - box.left));
    setTooltip({ code, x, y: event.clientY - box.top });
  };

  const shapes = useMemo(() => map && <Departements map={map} selected={selected} />, [map, selected]);

  return (
    <>
      <label htmlFor="departement">Votre département</label>
      <select id="departement" value={selected} onChange={(event) => setSelected(event.target.value)}>
        <option value="">Choisir dans la liste</option>
        {departements.map(([code, nom]) => (
          <option key={code} value={code}>
            {code} {nom}
          </option>
        ))}
      </select>
      <p className="reponse" aria-live="polite">
        {selected ? (
          <>
            <b>
              {nomDe(selected)} ({selected})
            </b>
            {reponses[zoneDe(selected)]}
          </>
        ) : (
          "Choisissez votre département, ou touchez la carte."
        )}
      </p>
      <div className={zoom ? "carte pres" : "carte"}>
        <svg
          ref={svgRef}
          viewBox="-6 -6 1012 975"
          role="img"
          aria-label="Carte de France des départements d'intervention"
          onClick={(event) => {
            const code = codeAt(event.target);
            if (code) setSelected(code);
          }}
          onPointerMove={moveTooltip}
          onPointerLeave={() => setTooltip(null)}
        >
          <g style={{ transform: zoom ?? "none" }}>{shapes}</g>
        </svg>
        {tooltip && (
          <span className="bulle" style={{ left: tooltip.x, top: tooltip.y }} aria-hidden="true">
            {nomDe(tooltip.code)} ({tooltip.code}) : {etiquettes[zoneDe(tooltip.code)]}
          </span>
        )}
        <button type="button" className="zoom" onClick={toggleZoom} disabled={!map}>
          {zoom ? "Voir toute la France" : "Voir la région de près"}
        </button>
      </div>
      <ul className="cles">
        <li>
          <i className="principale" />
          Zone principale
        </li>
        <li>
          <i className="secondaire" />
          Zone secondaire
        </li>
      </ul>
      <p className="zones-texte">
        Stab'Alp intervient surtout dans ces départements : {enPhrase(departementsPrincipaux)}.
        Également, selon les projets : {enPhrase(departementsSecondaires)}.
      </p>
    </>
  );
}
