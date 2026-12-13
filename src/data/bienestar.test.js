import { describe, it, expect } from 'vitest'
import { bienestar, beneficios } from './bienestar'

describe('bienestar', () => {
  it('el título es «El bienestar»', () => {
    expect(bienestar.titulo).toBe('El bienestar')
  })

  it('el cierre menciona que el arte acompaña', () => {
    expect(bienestar.cierre).toContain('arte acompaña')
  })

  it('el cierre menciona tratamiento', () => {
    expect(bienestar.cierre).toContain('tratamiento')
  })
})

describe('beneficios', () => {
  it('hay exactamente cinco beneficios', () => {
    expect(beneficios).toHaveLength(5)
  })

  it('los títulos están en el orden correcto', () => {
    const titulos = beneficios.map((b) => b.titulo)
    expect(titulos).toEqual([
      'Expresión',
      'Autoestima',
      'Calma',
      'Creatividad',
      'Autoconocimiento',
    ])
  })
})
