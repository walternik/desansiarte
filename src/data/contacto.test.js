import { describe, it, expect } from 'vitest'
import { contacto } from './contacto'

describe('contacto', () => {
  it('el email es desansiartesm@gmail.com', () => {
    expect(contacto.email).toBe('desansiartesm@gmail.com')
  })

  it('el instagram tiene la URL correcta', () => {
    expect(contacto.instagram).toBe('https://www.instagram.com/desansiarte/')
  })

  it('el facebook tiene la URL correcta', () => {
    expect(contacto.facebook).toBe(
      'https://www.facebook.com/p/Desansiarte-Arteterapia-61593527292800/',
    )
  })

  it('no tiene propiedad telefono', () => {
    expect(contacto).not.toHaveProperty('telefono')
  })

  it('el formulario apunta al endpoint de Formspree', () => {
    expect(contacto.formulario).toBe('https://formspree.io/f/mvkrawrl')
    expect(contacto.titulo).toBe('Contacto')
    expect(contacto.invitacionAntes).toContain('Completá el formulario')
  })

  it('el copyright incluye «Desansiarte ©» y el año actual', () => {
    const anioActual = new Date().getFullYear().toString()
    expect(contacto.copyright).toContain('Desansiarte ©')
    expect(contacto.copyright).toContain(anioActual)
  })
})
