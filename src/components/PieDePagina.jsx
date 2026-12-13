import logo from '../assets/logo.png'
import { contacto } from '../data/contacto'

function IconoContacto({ children }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function IconoInstagram() {
  return (
    <IconoContacto>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </IconoContacto>
  )
}

function IconoFacebook() {
  return (
    <IconoContacto>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </IconoContacto>
  )
}

function IconoMail() {
  return (
    <IconoContacto>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </IconoContacto>
  )
}

const claseIconoRed =
  'inline-flex h-11 w-11 items-center justify-center rounded text-violeta transition-colors hover:text-violeta-profundo focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta'

const girosDePetalo = [0, 45, 90, 135, 180, 225, 270, 315]

function Margarita({ clasePetalo, claseCentro, claseTamano, flor }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={claseTamano}
      aria-hidden="true"
      data-flor={flor}
    >
      {girosDePetalo.map((giro) => (
        <ellipse
          key={giro}
          cx="32"
          cy="15"
          rx="6.5"
          ry="13"
          className={clasePetalo}
          transform={`rotate(${giro} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="6.5" className={claseCentro} />
    </svg>
  )
}

function RamoDeMargaritas() {
  return (
    <div className="flex items-center" aria-hidden="true">
      <Margarita
        clasePetalo="fill-violeta"
        claseCentro="fill-lila"
        claseTamano="h-10 w-10 -translate-y-3"
        flor="margarita-violeta"
      />
      <Margarita
        clasePetalo="fill-rosa-flor"
        claseCentro="fill-rosa"
        claseTamano="relative z-10 h-16 w-16"
        flor="margarita"
      />
      <Margarita
        clasePetalo="fill-azul"
        claseCentro="fill-celeste"
        claseTamano="h-10 w-10 translate-y-3"
        flor="margarita-azul"
      />
    </div>
  )
}

export function PieDePagina() {
  return (
    <footer id="contacto" className="bg-lila py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* En móvil se apilan. Desde tablet, el copyright queda bajo los íconos. */}
        <div className="flex flex-col items-center gap-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-x-6 md:gap-y-4">
          {/* Logo */}
          <a
            href="#inicio"
            aria-label="Desansiarte — arteterapia, ir al inicio"
            className="md:col-start-1 md:row-start-1 md:justify-self-start"
          >
            <img
              src={logo}
              alt="Desansiarte — arteterapia"
              className="h-12 md:h-14 w-auto"
            />
          </a>

          {/* Redes y mail */}
          <div className="flex gap-2 md:col-start-2 md:row-start-1 md:justify-self-center">
            <a
              href={contacto.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={claseIconoRed}
            >
              <IconoInstagram />
            </a>
            <a
              href={contacto.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={claseIconoRed}
            >
              <IconoFacebook />
            </a>
            <a
              href={`mailto:${contacto.email}`}
              aria-label={`Correo: ${contacto.email}`}
              className={claseIconoRed}
            >
              <IconoMail />
            </a>
          </div>

          <div className="md:col-start-3 md:row-start-1 md:justify-self-end">
            <RamoDeMargaritas />
          </div>

          <p className="text-center font-body text-sm text-violeta-profundo/70 md:col-start-2 md:row-start-2 md:justify-self-center">
            {contacto.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
