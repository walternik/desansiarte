import { describe, it, expect } from 'vitest'
import { propuesta, recursos } from './propuesta'

describe('propuesta', () => {
  it('el título es «La propuesta»', () => {
    expect(propuesta.titulo).toBe('La propuesta')
  })
})

describe('recursos', () => {
  it('hay exactamente cuatro recursos', () => {
    expect(recursos).toHaveLength(4)
  })

  it('los títulos están en el orden correcto', () => {
    const titulos = recursos.map((r) => r.titulo)
    expect(titulos).toEqual(['Pintura', 'Collage y modelado', 'Escritura', 'Música y movimiento'])
  })

  it('los ids son únicos', () => {
    const ids = recursos.map((r) => r.id)
    const unicos = new Set(ids)
    expect(unicos.size).toBe(ids.length)
  })

  it('cada recurso tiene imagen y alt definidos', () => {
    for (const recurso of recursos) {
      expect(recurso.imagen, `${recurso.titulo} debe tener imagen`).toBeTruthy()
      expect(recurso.alt, `${recurso.titulo} debe tener alt`).toBeTruthy()
    }
  })

  it('cada recurso acredita una foto de licencia libre', () => {
    for (const recurso of recursos) {
      expect(recurso.credito, `${recurso.titulo} debe tener crédito`).toBeTruthy()
      expect(recurso.licencia, `${recurso.titulo} debe tener licencia`).toMatch(/CC0|CC BY/)
      expect(recurso.licenciaUrl, `${recurso.titulo} debe enlazar la licencia`).toMatch(/^https:\/\/creativecommons.org\//)
      expect(recurso.fuente, `${recurso.titulo} debe enlazar la ficha`).toMatch(/^https:\/\/commons.wikimedia.org\/wiki\/File:/)
    }
  })
})
