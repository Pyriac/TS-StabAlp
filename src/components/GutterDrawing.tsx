/** Détail d'un caniveau placé sous l'axe du racleur, en attendant une photo. */
export default function GutterDrawing() {
  return (
    <svg
      className="detail-caniveau"
      viewBox="0 -13 320 213"
      role="img"
      aria-label="Le racleur pousse les bouses sur le sol, les jus tombent dans le caniveau placé sous son axe"
    >
      {/* Dalle et caniveau */}
      <path
        fill="#5d6873"
        d="M0 124H146V136H128V182H192V136H174V124H320V200H0ZM0 96h34v28H0zM286 96h34v28h-34z"
      />
      <path fill="#fff" d="M134 136h52v40h-52z" />
      <path fill="#7a5b35" d="M134 156h52v20h-52z" />
      {/* Litière, racleur et bouses */}
      <path fill="#e3c26f" d="M0 96v-9q16-5 34 0v9zM286 96v-9q16-5 34 0v9z" />
      <path fill="#0f6780" d="M42 82H278V112H42Z" />
      <circle cx="160" cy="116" r="8" fill="#1d2027" />
      <path
        fill="#8f6b3f"
        d="M38 124q2-20 20-18 12-14 30-5 20-9 32 6 14 1 18 17zM182 124q4-17 18-17 12-15 32-6 18-9 30 5 18-2 20 18z"
      />
      <path
        stroke="#7a5b35"
        strokeWidth="3.5"
        strokeLinecap="round"
        d="M152 129v6m16-5v6m-8 3v7"
      />
      <path stroke="#1d2027" strokeWidth="1.5" d="M88 60V96M160 44V78M232 60V96" />
      <g fill="#1d2027">
        <text x="88" y="52">
          Bouses
        </text>
        <text x="160" y="36">
          Racleur
        </text>
        <text x="232" y="52">
          Bouses
        </text>
        <text x="160" y="195" fill="#fff">
          Jus
        </text>
      </g>
    </svg>
  );
}
