import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SeccionInicio } from './SeccionInicio'

describe('SeccionInicio', () => {
  it('tiene un único h1 con el texto definido', () => {
    render(<SeccionInicio />)
    const titulos = screen.getAllByRole('heading', { level: 1 })
    expect(titulos).toHaveLength(1)
    expect(titulos[0]).toHaveTextContent('Arteterapia')
  })

  it('muestra «Cuando las palabras no alcanzan» como subtítulo', () => {
    render(<SeccionInicio />)
    expect(screen.getByText('Cuando las palabras no alcanzan')).toBeInTheDocument()
  })

  it('el botón «Conocé la propuesta» apunta a #propuesta', () => {
    render(<SeccionInicio />)
    const enlace = screen.getByRole('link', { name: 'Conocé la propuesta' })
    expect(enlace).toHaveAttribute('href', '#propuesta')
  })

  it('el botón «Escribime» apunta a #contacto', () => {
    render(<SeccionInicio />)
    const enlace = screen.getByRole('link', { name: 'Escribime' })
    expect(enlace).toHaveAttribute('href', '#contacto')
  })

  it('el FondoAnimado tiene aria-hidden="true"', () => {
    render(<SeccionInicio />)
    const fondo = document.querySelector('[aria-hidden="true"]')
    expect(fondo).toBeInTheDocument()
    expect(fondo).toHaveAttribute('aria-hidden', 'true')
  })

  it('la imagen de Inicio tiene el texto alternativo correcto', () => {
    render(<SeccionInicio />)
    const imagen = screen.getByAltText('Manos pintando con acuarela sobre un dibujo a lápiz')
    expect(imagen).toHaveAttribute('title', 'Foto: Nik MacMillan, CC0 (recorte)')
  })

  it('el FondoAnimado tiene pointer-events-none', () => {
    render(<SeccionInicio />)
    const fondo = document.querySelector('[aria-hidden="true"]')
    expect(fondo.className).toMatch(/pointer-events-none/)
  })
})
