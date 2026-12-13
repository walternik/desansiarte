import { inicio } from '../data/inicio'
import { FondoAnimado } from './FondoAnimado'

export function SeccionInicio() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-crema scroll-mt-20"
    >
      <FondoAnimado />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 md:min-h-[calc(100vh-5rem)] md:flex md:items-center">
        <div className="md:grid md:grid-cols-2 md:gap-12 md:items-center w-full">

          {/* Columna de texto */}
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-azul">
              {inicio.eyebrow}
            </p>

            <div className="flex flex-col gap-3">
              <h1 className="font-heading text-4xl font-semibold leading-tight text-violeta sm:text-5xl lg:text-6xl">
                {inicio.titulo}
              </h1>
              <p className="font-heading text-3xl font-semibold leading-tight text-violeta sm:text-4xl">
                {inicio.subtitulo}
              </p>
            </div>

            <p className="font-body text-lg leading-relaxed text-violeta-profundo">
              {inicio.parrafo}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="#propuesta"
                className="font-body inline-block rounded-lg bg-violeta px-6 py-3 text-center text-base font-semibold text-blanco transition-colors hover:bg-violeta-profundo focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta focus-visible:ring-offset-2"
              >
                {inicio.botonPropuesta}
              </a>
              <a
                href="#contacto"
                className="font-body inline-block rounded-lg border-2 border-violeta px-6 py-3 text-center text-base font-semibold text-violeta transition-colors hover:bg-violeta hover:text-blanco focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta focus-visible:ring-offset-2"
              >
                {inicio.botonContacto}
              </a>
            </div>
          </div>

          {/* Imagen — debajo de los botones en móvil, segunda columna en md+ */}
          <div className="mt-10 md:mt-0">
            <img
              src={inicio.imagen}
              alt={inicio.alt}
              title={`Foto: ${inicio.credito}, ${inicio.licencia} (recorte)`}
              width={800}
              height={600}
              fetchPriority="high"
              className="w-full rounded-2xl object-cover aspect-[4/3] shadow-md"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
