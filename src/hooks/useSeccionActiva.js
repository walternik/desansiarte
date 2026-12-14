import { useEffect, useState } from 'react'

const UMBRAL_SECCION = 0.3

/**
 * Observa las secciones cuyo `id` aparece en `idsDeSeccion` y devuelve el `id`
 * de la primera que ocupa al menos un 30 % de su alto. Devuelve `null` si el
 * navegador no soporta `IntersectionObserver` o mientras ninguna llega a ese umbral.
 *
 * @param {string[]} idsDeSeccion  IDs de las secciones a observar.
 * @returns {string|null}
 */
export function useSeccionActiva(idsDeSeccion) {
  const [seccionActiva, setSeccionActiva] = useState(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return
    }

    const mapaVisibilidad = new Map(idsDeSeccion.map((id) => [id, false]))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const visible = entry.intersectionRatio >= UMBRAL_SECCION
          mapaVisibilidad.set(entry.target.id, visible)
        })

        const activa = idsDeSeccion.find((id) => mapaVisibilidad.get(id)) ?? null
        setSeccionActiva(activa)
      },
      { threshold: [0, UMBRAL_SECCION] },
    )

    const elementos = idsDeSeccion
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    elementos.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [idsDeSeccion])

  return seccionActiva
}
