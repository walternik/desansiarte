import { useState } from 'react'
import { contacto } from '../data/contacto'

const LARGO_MAXIMO_NOMBRE = 80
const LARGO_MAXIMO_CORREO = 120
const LARGO_MAXIMO_MENSAJE = 2000

const ERRORES_VACIOS = { nombre: '', correo: '', mensaje: '' }

const ID_CAMPO = {
  nombre: 'contacto-nombre',
  correo: 'contacto-email',
  mensaje: 'contacto-mensaje',
}

function correoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)
}

function mensajesDeCampos(nombre, email, mensaje) {
  return {
    nombre: nombre ? '' : contacto.errorNombre,
    correo: !email
      ? contacto.errorCorreoVacio
      : correoValido(email)
        ? ''
        : contacto.errorCorreoInvalido,
    mensaje: mensaje ? '' : contacto.errorMensaje,
  }
}

function hayMensajes(mensajes) {
  return Object.values(mensajes).some(Boolean)
}

function Trazo({ className, children, vista = '0 0 64 64' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={vista}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`absolute text-azul ${className}`}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function DibujoSol({ className }) {
  return (
    <Trazo className={className}>
      <circle cx="32" cy="32" r="9" />
      <path d="M32 8c.6 2.4-.4 4.2.2 7" />
      <path d="M32 49c-.5 2.2.6 4.4-.2 7" />
      <path d="M8 32c2.6-.4 4.4.6 7 .1" />
      <path d="M49 32c2.2.5 4.2-.4 7.2.3" />
      <path d="M14 15c2 1.6 3.4 3.2 5.2 4.6" />
      <path d="M45 44c1.8 1.6 3.2 3.4 4.8 5" />
      <path d="M49 15c-1.8 1.8-3.2 3.2-5 4.8" />
      <path d="M15 49c1.6-1.6 3.4-3 5-4.6" />
    </Trazo>
  )
}

function DibujoFlor({ className }) {
  const girosDePetalo = [8, 80, 152, 224, 296]
  return (
    <Trazo className={className}>
      {girosDePetalo.map((giro) => (
        <ellipse
          key={giro}
          cx="32"
          cy="16"
          rx="5.5"
          ry="12"
          transform={`rotate(${giro} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="4.5" />
    </Trazo>
  )
}

function DibujoPerro({ className }) {
  return (
    <Trazo className={className} vista="0 0 96 64">
      <path d="M18 16c-8-5-3-14 5-10" />
      <circle cx="20" cy="26" r="10" />
      <circle cx="17" cy="24" r="1.2" fill="currentColor" stroke="none" />
      <path d="M12 29c-6 .8-8 5-5 7" />
      <circle cx="7" cy="34" r="1.2" fill="currentColor" stroke="none" />
      <path d="M29 30c2 2 5 2 8 1" />
      <ellipse cx="58" cy="36" rx="20" ry="12" />
      <path d="M76 30c8-2 14-9 11-15" />
      <path d="M44 47c-.6 5 .5 9-.3 13" />
      <path d="M54 48c.5 5-.2 9 .4 13" />
      <path d="M68 46c.7 5 .2 9 1.1 13" />
    </Trazo>
  )
}

function DibujoAve({ className }) {
  return (
    <Trazo className={className} vista="0 0 80 64">
      <path d="M8 32c7-7 10-4 14-2" />
      <path d="M10 40c7-1 10 3 14 1" />
      <ellipse cx="36" cy="36" rx="14" ry="9" />
      <path d="M28 34c3-11 16-13 20-2" />
      <circle cx="52" cy="28" r="7" />
      <path d="M58 27c2.4.4 4.2.8 5.6 1.6" />
      <path d="M58 31c2 .5 3.6.8 5 1.4" />
      <circle cx="54" cy="26" r="1.1" fill="currentColor" stroke="none" />
      <path d="M32 44c-.5 6-1.2 10-.2 13" />
      <path d="M42 44c.6 6 .2 10 1.2 13" />
      <path d="M30 57h6" />
      <path d="M41 57h6" />
    </Trazo>
  )
}

function DibujoPersona({ className }) {
  return (
    <Trazo className={className}>
      <circle cx="32" cy="13" r="6.5" />
      <circle cx="29.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="34.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
      <path d="M29 16c1.2 1.1 3.2 1.2 4.6.1" />
      <path d="M32 20c.8 6-.6 12 .4 16" />
      <path d="M17 31c5-.8 9-1.4 15-.2 5.2 1 9.4.2 15 1.4" />
      <path d="M32 36c-1.2 5.5-4.6 11-7.2 16" />
      <path d="M32.6 36c1.6 5.6 5 10.6 9 15" />
    </Trazo>
  )
}

function DibujosContacto() {
  return (
    <div
      className="pointer-events-none absolute inset-0 hidden md:block"
      aria-hidden="true"
      data-dibujos-contacto
    >
      <div data-lado="izquierda">
        <DibujoSol className="left-[2%] top-[7%] w-16 -rotate-12 lg:left-[5%] lg:w-28" />
        <DibujoFlor className="left-[6%] top-[40%] w-12 rotate-6 lg:left-[9%] lg:w-20" />
        <DibujoPerro className="bottom-[22%] left-[1%] w-24 -rotate-6 lg:left-[4%] lg:w-36" />
      </div>
      <div data-lado="derecha">
        <DibujoFlor className="right-[6%] top-[26%] w-16 -rotate-6 lg:right-[10%] lg:w-28" />
        <DibujoAve className="right-[2%] top-[56%] w-20 -rotate-12 lg:right-[5%] lg:w-32" />
        <DibujoPersona className="bottom-[3%] right-[10%] w-14 rotate-6 lg:right-[14%] lg:w-24" />
      </div>
    </div>
  )
}

function EnlaceCorreo({ conSubrayado = true }) {
  const claseSubrayado = conSubrayado
    ? 'underline decoration-current underline-offset-4'
    : ''

  return (
    <a
      href={`mailto:${contacto.email}`}
      className={`font-semibold ${claseSubrayado} focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta rounded-sm`}
    >
      {contacto.email}
    </a>
  )
}

const claseAviso =
  'mt-2 rounded-lg bg-lila px-3 py-2 font-body text-base font-semibold leading-relaxed text-violeta'

const claseCampo =
  'w-full min-h-11 rounded-lg border border-violeta/25 bg-blanco px-3 py-3 font-body text-base text-violeta outline-none aria-invalid:border-violeta focus-visible:ring-2 focus-visible:ring-violeta'

export function SeccionContacto() {
  const [estado, setEstado] = useState('inicial')
  const [errores, setErrores] = useState(ERRORES_VACIOS)

  function alEscribir(campo) {
    setErrores((actuales) => (
      actuales[campo] ? { ...actuales, [campo]: '' } : actuales
    ))
  }

  async function enviarConsulta(evento) {
    evento.preventDefault()
    const formulario = evento.currentTarget
    const datos = new FormData(formulario)
    const trampa = String(datos.get('_gotcha') ?? '').trim()

    if (trampa) {
      setEstado('enviado')
      return
    }

    const nombre = String(datos.get('nombre') ?? '').trim()
    const email = String(datos.get('email') ?? '').trim()
    const mensaje = String(datos.get('mensaje') ?? '').trim()
    const mensajes = mensajesDeCampos(nombre, email, mensaje)

    if (hayMensajes(mensajes)) {
      setErrores(mensajes)
      setEstado('inicial')
      const campo = ['nombre', 'correo', 'mensaje'].find((clave) => mensajes[clave])
      if (campo) document.getElementById(ID_CAMPO[campo])?.focus()
      return
    }

    setErrores(ERRORES_VACIOS)

    const envio = new FormData()
    envio.set('nombre', nombre)
    envio.set('email', email)
    envio.set('mensaje', mensaje)
    envio.set('_replyto', email)
    envio.set('_subject', contacto.asunto)

    setEstado('enviando')

    try {
      const respuesta = await fetch(contacto.formulario, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: envio,
      })
      if (!respuesta.ok) {
        setEstado('error')
        return
      }
      formulario.reset()
      setEstado('enviado')
    } catch {
      setEstado('error')
    }
  }

  return (
    <section id="contacto" className="relative overflow-hidden bg-crema scroll-mt-20">
      <DibujosContacto />

      <div className="relative z-10 mx-auto max-w-lg px-4 py-16 sm:px-6">
        <h2 className="font-heading text-3xl font-semibold text-violeta sm:text-4xl mb-4">
          {contacto.titulo}
        </h2>

        <p className="font-body text-lg leading-relaxed text-violeta">
          {contacto.invitacionAntes}<EnlaceCorreo conSubrayado={false} />.
        </p>

        {estado === 'enviado' ? (
          <p
            role="status"
            className="mt-8 rounded-2xl bg-blanco px-6 py-8 font-body text-lg leading-relaxed text-violeta"
          >
            {contacto.mensajeExito}
          </p>
        ) : (
          <form
            className="relative mt-8 flex flex-col gap-5 rounded-2xl bg-blanco px-6 py-8"
            onSubmit={enviarConsulta}
            noValidate
          >
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="contacto-gotcha">No completar</label>
              <input
                id="contacto-gotcha"
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="contacto-nombre" className="mb-2 font-body text-base font-semibold text-violeta">
                {contacto.etiquetaNombre}
              </label>
              <input
                id="contacto-nombre"
                name="nombre"
                type="text"
                required
                autoComplete="name"
                maxLength={LARGO_MAXIMO_NOMBRE}
                aria-invalid={errores.nombre ? true : undefined}
                aria-describedby={errores.nombre ? 'contacto-nombre-error' : undefined}
                onInput={() => alEscribir('nombre')}
                className={claseCampo}
              />
              {errores.nombre ? (
                <p id="contacto-nombre-error" role="alert" className={claseAviso}>
                  {errores.nombre}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col">
              <label htmlFor="contacto-email" className="mb-2 font-body text-base font-semibold text-violeta">
                {contacto.etiquetaCorreo}
              </label>
              <input
                id="contacto-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={LARGO_MAXIMO_CORREO}
                aria-invalid={errores.correo ? true : undefined}
                aria-describedby={errores.correo ? 'contacto-correo-error' : undefined}
                onInput={() => alEscribir('correo')}
                className={claseCampo}
              />
              {errores.correo ? (
                <p id="contacto-correo-error" role="alert" className={claseAviso}>
                  {errores.correo}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col">
              <label htmlFor="contacto-mensaje" className="mb-2 font-body text-base font-semibold text-violeta">
                {contacto.etiquetaMensaje}
              </label>
              <textarea
                id="contacto-mensaje"
                name="mensaje"
                required
                rows={5}
                maxLength={LARGO_MAXIMO_MENSAJE}
                aria-invalid={errores.mensaje ? true : undefined}
                aria-describedby={errores.mensaje ? 'contacto-mensaje-error' : undefined}
                onInput={() => alEscribir('mensaje')}
                className={claseCampo}
              />
              {errores.mensaje ? (
                <p id="contacto-mensaje-error" role="alert" className={claseAviso}>
                  {errores.mensaje}
                </p>
              ) : null}
            </div>

            {estado === 'error' ? (
              <p role="alert" className={claseAviso}>
                {contacto.mensajeErrorAntes}<EnlaceCorreo />.
              </p>
            ) : null}

            <button
              type="submit"
              disabled={estado === 'enviando'}
              className="font-body inline-block rounded-lg bg-violeta px-6 py-3 text-center text-base font-semibold text-blanco transition-colors hover:bg-violeta-profundo focus:outline-none focus-visible:ring-2 focus-visible:ring-violeta focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {estado === 'enviando' ? contacto.botonEnviando : contacto.botonEnviar}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
