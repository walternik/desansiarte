import { describe, it, expect } from 'vitest'
import { enlacesNavegacion } from './enlacesNavegacion'

describe('enlacesNavegacion', () => {
  it('tiene exactamente cuatro elementos', () => {
    expect(enlacesNavegacion).toHaveLength(4)
  })

  it('los ids están en el orden correcto', () => {
    const ids = enlacesNavegacion.map((e) => e.id)
    expect(ids).toEqual(['inicio', 'propuesta', 'bienestar', 'contacto'])
  })

  it('las etiquetas están en el orden correcto', () => {
    const etiquetas = enlacesNavegacion.map((e) => e.etiqueta)
    expect(etiquetas).toEqual(['Inicio', 'La propuesta', 'El bienestar', 'Contacto'])
  })
})
