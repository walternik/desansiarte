import { useState } from 'react'
import logo from '../assets/logo.png'
import { enlacesNavegacion } from '../data/enlacesNavegacion'
import { useSeccionActiva } from '../hooks/useSeccionActiva'

const IDS_SECCIONES = enlacesNavegacion.map((e) => e.id)

function claseEnlace(activo, bloque) {
  const base = [
    bloque ? 'flex items-center w-full text-left text-base' : 'inline-flex items-center text-sm',
    'font-body font-semibold min-h-11 rounded-lg px-3 py-2 transition-colors',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta focus-visible:ring-offset-2 focus-visible:ring-offset-lila',
  ].join(' ')

  if (activo) return `${base} bg-violeta text-blanco`
  return `${base} text-violeta hover:bg-blanco/70`
}

export function Encabezado() {
  const seccionActiva = useSeccionActiva(IDS_SECCIONES)
  const [menuAbierto, setMenuAbierto] = useState(false)

  function cerrarMenu() {
    setMenuAbierto(false)
  }

  return (
    <header className="sticky top-0 z-50 bg-lila border-b border-violeta/15">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#inicio" onClick={cerrarMenu} aria-label="Desansiarte — arteterapia, ir al inicio">
          <img
            src={logo}
            alt="Desansiarte — arteterapia"
            className="h-16 md:h-20 w-auto"
          />
        </a>

        {/* Navegación escritorio */}
        <nav
          id="menu-principal"
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-2"
        >
          {enlacesNavegacion.map(({ id, etiqueta }) => {
            const activo = seccionActiva === id
            return (
              <a
                key={id}
                href={`#${id}`}
                className={claseEnlace(activo, false)}
                aria-current={activo ? 'true' : undefined}
              >
                {etiqueta}
              </a>
            )
          })}
        </nav>

        {/* Botón menú móvil */}
        <button
          type="button"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          aria-controls="menu-movil"
          onClick={() => setMenuAbierto((prev) => !prev)}
          className="md:hidden p-2 rounded text-violeta-profundo hover:text-violeta focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta"
        >
          {menuAbierto ? (
            /* Icono X */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            /* Icono hamburguesa */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menú móvil desplegable */}
      {menuAbierto && (
        <nav
          id="menu-movil"
          aria-label="Navegación principal"
          className="md:hidden bg-lila border-t border-violeta/15 px-4 pb-4"
        >
          <ul className="flex flex-col gap-1 mt-2">
            {enlacesNavegacion.map(({ id, etiqueta }) => {
              const activo = seccionActiva === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={cerrarMenu}
                    className={claseEnlace(activo, true)}
                    aria-current={activo ? 'true' : undefined}
                  >
                    {etiqueta}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
