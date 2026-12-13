export function FondoAnimado() {
  return (
    <div
      aria-hidden="true"
      className="fondo-animado pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* ── Manchas de acuarela ── */}

      {/* Mancha lila, esquina superior derecha */}
      <div
        className="absolute -top-16 -right-16 h-72 w-72 rounded-full bg-lila opacity-30"
        style={{ animation: 'pulso-acuarela 11s ease-in-out infinite' }}
      />

      {/* Mancha celeste, borde inferior izquierdo — solo md+ */}
      <div
        className="hidden md:block absolute -bottom-20 -left-20 h-80 w-96 rounded-full bg-celeste opacity-25"
        style={{ animation: 'pulso-acuarela 14s ease-in-out infinite 2s' }}
      />

      {/* Mancha rosa, centro-izquierda — solo md+ */}
      <div
        className="hidden md:block absolute top-1/3 -left-10 h-48 w-48 rounded-full bg-rosa opacity-20"
        style={{ animation: 'pulso-acuarela 9s ease-in-out infinite 1s' }}
      />

      {/* Mancha lila pequeña, parte baja derecha */}
      <div
        className="absolute bottom-10 right-8 h-36 w-36 rounded-full bg-lila opacity-25"
        style={{ animation: 'pulso-acuarela 10s ease-in-out infinite 3s' }}
      />

      {/* ── Trazos ── */}

      {/* Trazo 1 — arco superior izquierdo */}
      <svg
        className="absolute top-8 left-4 w-40 h-24 opacity-20"
        viewBox="0 0 160 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: 'deriva-trazo 13s ease-in-out infinite' }}
      >
        <path
          d="M10 70 Q50 10 150 30"
          stroke="#402761"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Trazo 2 — curva inferior derecha — solo md+ */}
      <svg
        className="hidden md:block absolute bottom-16 right-16 w-48 h-28 opacity-15"
        viewBox="0 0 160 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: 'deriva-trazo 10s ease-in-out infinite 4s' }}
      >
        <path
          d="M5 20 Q80 70 155 15"
          stroke="#402761"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* ── Recortes de collage (solo md+) ── */}

      {/* Recorte 1 — esquina superior izquierda */}
      <div
        className="hidden md:block absolute top-12 left-12 h-10 w-16 rounded-sm bg-lila opacity-30"
        style={{
          transform: 'rotate(-6deg)',
          animation: 'flotar-recorte 8s ease-in-out infinite',
        }}
      />

      {/* Recorte 2 — borde derecho medio */}
      <div
        className="hidden md:block absolute top-1/2 right-6 h-8 w-12 rounded-sm bg-celeste opacity-25"
        style={{
          transform: 'rotate(4deg)',
          animation: 'flotar-recorte 12s ease-in-out infinite 1.5s',
        }}
      />

      {/* Recorte 3 — esquina inferior izquierda */}
      <div
        className="hidden md:block absolute bottom-12 left-20 h-10 w-14 rounded-sm bg-rosa opacity-30"
        style={{
          transform: 'rotate(-3deg)',
          animation: 'flotar-recorte 10s ease-in-out infinite 3s',
        }}
      />
    </div>
  )
}
