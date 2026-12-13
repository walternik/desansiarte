import { describe, it, expect } from 'vitest'
import { inicio } from './inicio'

describe('inicio', () => {
  it('el título es «Arteterapia»', () => {
    expect(inicio.titulo).toBe('Arteterapia')
  })

  it('el subtítulo es «Cuando las palabras no alcanzan»', () => {
    expect(inicio.subtitulo).toBe('Cuando las palabras no alcanzan')
  })

  it('el párrafo menciona arteterapia', () => {
    expect(inicio.parrafo).toContain('arteterapia')
  })

  it('el botón de propuesta es «Conocé la propuesta»', () => {
    expect(inicio.botonPropuesta).toBe('Conocé la propuesta')
  })

  it('el botón de contacto es «Escribime»', () => {
    expect(inicio.botonContacto).toBe('Escribime')
  })

  it('tiene imagen y alt definidos', () => {
    expect(inicio.imagen).toBeTruthy()
    expect(inicio.alt).toBeTruthy()
  })
})
