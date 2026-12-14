import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { enlacesNavegacion } from './data/enlacesNavegacion'

describe('App — estructura semántica', () => {
  it('contiene un elemento header', () => {
    render(<App />)
    expect(document.querySelector('header')).toBeInTheDocument()
  })

  it('contiene un elemento main', () => {
    render(<App />)
    expect(document.querySelector('main')).toBeInTheDocument()
  })

  it('contiene exactamente cuatro section dentro de main', () => {
    render(<App />)
    const main = document.querySelector('main')
    const secciones = main.querySelectorAll('section')
    expect(secciones).toHaveLength(4)
  })

  it('contiene un elemento footer', () => {
    render(<App />)
    expect(document.querySelector('footer')).toBeInTheDocument()
  })

  it('cada enlace del header apunta a un ancla existente en la página', () => {
    render(<App />)

    enlacesNavegacion.forEach(({ id }) => {
      // El ancla debe existir como elemento con ese id
      const ancla = document.getElementById(id)
      expect(ancla).toBeInTheDocument()

      // Al menos un enlace con href="#<id>" debe estar en el header
      const header = document.querySelector('header')
      const enlace = header.querySelector(`a[href="#${id}"]`)
      expect(enlace).toBeInTheDocument()
    })
  })

  it('las secciones tienen los ids correctos: inicio, propuesta, bienestar y contacto', () => {
    render(<App />)
    expect(document.getElementById('inicio')).toBeInTheDocument()
    expect(document.getElementById('propuesta')).toBeInTheDocument()
    expect(document.getElementById('bienestar')).toBeInTheDocument()
    expect(document.getElementById('contacto').tagName).toBe('SECTION')
  })

  it('el footer no usa el id contacto', () => {
    render(<App />)
    expect(document.querySelector('footer')).not.toHaveAttribute('id', 'contacto')
  })
})
