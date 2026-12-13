import { propuesta, recursos } from '../data/propuesta'

export function SeccionPropuesta() {
  return (
    <section
      id="propuesta"
      className="bg-celeste scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-semibold text-violeta sm:text-4xl mb-4">
          {propuesta.titulo}
        </h2>

        <p className="font-body text-lg leading-relaxed text-violeta max-w-3xl mb-12">
          {propuesta.introduccion}
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
          {recursos.map((recurso) => (
            <li key={recurso.id} className="tarjeta-recurso">
              <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-blanco shadow-sm">
                <div className="tarjeta-recurso__imagen-contenedor overflow-hidden aspect-[3/2] border-b-2 border-azul">
                  <img
                    src={recurso.imagen}
                    alt={recurso.alt}
                    title={`Foto: ${recurso.credito}, ${recurso.licencia} (recorte)`}
                    loading="lazy"
                    width={480}
                    height={320}
                    className="tarjeta-recurso__imagen w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <h3 className="font-heading text-xl font-semibold text-violeta">
                    {recurso.titulo}
                  </h3>
                  <p className="font-body text-base leading-relaxed text-violeta">
                    {recurso.descripcion}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
