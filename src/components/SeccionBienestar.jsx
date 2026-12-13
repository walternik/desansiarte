import { bienestar, beneficios } from '../data/bienestar'

function IconoTrazo({ children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-10 w-10 shrink-0 text-azul"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function IconoExpresion() {
  return (
    <IconoTrazo>
      <path d="M9 18c0-7 8-11 16-10 9 1 14 8 13 16-1 8-9 13-17 12-4-1-6 3-10 7 2-6 1-8-1-11-3-4-2-10-1-14z" />
      <path d="M16 24c3 2 5-2 9-1 3 1 5 2 8-1" />
    </IconoTrazo>
  )
}

function IconoAutoestima() {
  return (
    <IconoTrazo>
      <path d="M24 40c-2-2-14-10-16-18-2-8 2-14 8-13 4 1 6 4 8 7 2-4 5-8 10-7 7 1 9 8 7 14-3 8-14 15-17 17z" />
    </IconoTrazo>
  )
}

function IconoCalma() {
  return (
    <IconoTrazo>
      <path d="M6 14c5 1 7-6 13-5 6 1 5 7 12 6 6-1 6-7 11-5" />
      <path d="M6 24c6-1 7 6 14 5 6-1 5-7 12-6 6 1 6 7 10 5" />
      <path d="M8 34c5 1 6-5 12-4 6 1 5 6 11 5 5-1 6-5 9-4" />
    </IconoTrazo>
  )
}

function IconoCreatividad() {
  return (
    <IconoTrazo>
      <path d="M10 34c2 6 8 8 12 4 3-3 2-8-1-11-4-2-9 1-11 7z" />
      <path d="M18 26c3 1 6 0 8-2" />
      <path d="M24 25c6-6 12-12 16-16" />
      <path d="M22 28c6-5 11-11 15-15" />
      <circle cx="12" cy="40" r="1.6" fill="currentColor" stroke="none" />
    </IconoTrazo>
  )
}

function IconoAutoconocimiento() {
  return (
    <IconoTrazo>
      <path d="M4 25c6-11 15-16 20-15 8 1 15 6 20 14-6 10-14 15-21 14-8-1-14-7-19-13z" />
      <circle cx="24" cy="24" r="6" />
      <circle cx="26" cy="23" r="2" fill="currentColor" stroke="none" />
    </IconoTrazo>
  )
}

const iconosBeneficio = {
  expresion: IconoExpresion,
  autoestima: IconoAutoestima,
  calma: IconoCalma,
  creatividad: IconoCreatividad,
  autoconocimiento: IconoAutoconocimiento,
}

export function SeccionBienestar() {
  return (
    <section
      id="bienestar"
      className="bg-blanco scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-semibold text-violeta sm:text-4xl mb-2">
          {bienestar.titulo}
        </h2>

        <div className="h-1 w-16 bg-azul mb-8 rounded-full" />

        <p className="font-body text-lg leading-relaxed text-violeta max-w-3xl mb-10">
          {bienestar.introduccion}
        </p>

        <ul className="flex flex-col gap-4 list-none p-0 m-0 mb-10">
          {beneficios.map((beneficio) => {
            const Icono = iconosBeneficio[beneficio.id]
            return (
            <li
              key={beneficio.id}
              className="flex gap-5 items-start rounded-2xl bg-crema px-6 py-5"
            >
              {Icono ? <Icono /> : null}
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-semibold text-violeta">
                  {beneficio.titulo}
                </h3>
                <p className="font-body text-base leading-relaxed text-violeta">
                  {beneficio.descripcion}
                </p>
              </div>
            </li>
            )
          })}
        </ul>

        <p className="font-body text-base leading-relaxed text-violeta max-w-3xl">
          {bienestar.cierre}
        </p>
      </div>
    </section>
  )
}
