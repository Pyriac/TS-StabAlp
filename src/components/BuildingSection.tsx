import type { CSSProperties } from "react";
import { scrollToAnchor } from "../scroll";

export type Marker = {
  /** Ancre de l'explication */
  id: string;
  title: string;
};

type BuildingSectionProps = {
  /** Dans l'ordre des parties du dessin : grange, fosse, caniveau, pailleuse */
  markers: Marker[];
  /** Explication en cours de lecture : les autres parties s'estompent (ordinateur) */
  active: string | null;
};

/** Position des numéros sur le dessin, en % de sa largeur et de sa hauteur */
const positions = [
  { left: "38.9%", top: "17.7%" },
  { left: "76.1%", top: "81.9%" },
  { left: "37.8%", top: "81.9%" },
  { left: "38.9%", top: "49.8%" },
] satisfies CSSProperties[];

/** Coupe d'un bâtiment dans la pente. Chaque numéro mène à son explication. */
export default function BuildingSection({ markers, active }: BuildingSectionProps) {
  const partClass = (index: number) =>
    active && markers[index].id !== active ? "partie estompee" : "partie";

  return (
    <div className="coupe">
      <svg
        viewBox="0 18 360 262"
        role="img"
        aria-label="Coupe d'un bâtiment dans la pente : la grange est au-dessus de la stabulation, et la fosse est sous la fumière, en contrebas"
      >
        {/* Terrain */}
        <path fill="#a9bd9f" d="M0 92 56 120V196H224V252H324V216L360 230V280H0Z" />

        <g className={partClass(0)}>
          <path fill="#ecd8b4" d="M62 86 140 44 218 86V124H62Z" />
          <path
            fill="#d3a94f"
            d="M68 124V97q9-9 19-5 7-15 22-10 12-13 27-4 14-8 24 5 14-5 22 7 14-3 18 10l8 24Z"
          />
          <text x="140" y="116" fill="#1d2027">
            Grange
          </text>
        </g>

        {/* Murs, dalles et toit */}
        <path fill="#fff" d="M62 130H218V190H62Z" />
        <path
          fill="#5d6873"
          d="M56 116h6v80h-6zM218 88h6v108h-6zM56 124H224v6H56zM56 190h70v6H56zM146 190h78v6h-78z"
        />
        <path
          fill="none"
          stroke="#1d2027"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M42 95 140 42 238 95"
        />

        {/* Litière et vaches */}
        <path
          fill="#e3c26f"
          d="M62 190v-4q12-4 24-2t24-1v7zM162 190v-7q14-2 28 1t28-1v7z"
        />
        <g fill="#1d2027">
          <path
            id="vache"
            d="M67 166q1-3 5-3h23q4 0 6-3l3-3 2 2 5 3-1 4-6 1q-1 6-5 7v13h-3.5v-11H79v11h-3.5v-11q-4-1-5-5l-1 9h-1.5z"
          />
          <use href="#vache" transform="matrix(-1 0 0 1 282 0)" />
        </g>

        <g className={partClass(3)}>
          <path stroke="#0f6780" strokeWidth="3" d="M66 137H214" />
          <path fill="#0f6780" d="M168 137h4v5h11v-5h4v5h6v14h-32v-14h7z" />
          <path
            stroke="#c99a35"
            strokeWidth="2"
            strokeLinecap="round"
            d="m166 161-3 3m9-3v4m6-4 2 3m5-3 3 4m-20 3-2 3m9-3v3m8-3 2 3"
          />
        </g>

        <g className={partClass(2)}>
          <path fill="none" stroke="#7a5b35" strokeWidth="5" d="m144 206 84 10" />
          <path fill="#5d6873" d="M122 190h28v24h-28z" />
          <path fill="#fff" d="M127 190h18v19h-18z" />
          <path fill="#7a5b35" d="M127 200h18v9h-18z" />
        </g>

        <g className={partClass(1)}>
          <path fill="#5d6873" d="M224 196h6v50h88v-70h6v76H224z" />
          <path fill="#fff" d="M230 201h88v45h-88z" />
          <path fill="#7a5b35" d="M230 218h88v28h-88z" />
          <path fill="#8f6b3f" d="M232 196q4-22 20-24 10-13 24-6 16-3 22 10 12 4 16 20z" />
          <path stroke="#1d2027" strokeWidth="5" strokeDasharray="7 4" d="M230 198.5H318" />
          <path
            stroke="#7a5b35"
            strokeWidth="2"
            strokeLinecap="round"
            d="M243 204v4m22-3v4m22-5v4m20-3v4"
          />
          <text x="276" y="188" fill="#fff">
            Fumière
          </text>
        </g>
      </svg>
      {markers.map(({ id, title }, i) => (
        <a
          key={id}
          href={`#${id}`}
          className={id === active ? "puce actuelle" : "puce"}
          style={positions[i]}
          aria-label={`${i + 1}, ${title}`}
          onClick={scrollToAnchor}
        >
          <span className="rond">{i + 1}</span>
        </a>
      ))}
    </div>
  );
}
