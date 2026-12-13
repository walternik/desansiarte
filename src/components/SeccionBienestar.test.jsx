import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { beneficios } from '../data/bienestar'
import { SeccionBienestar } from './SeccionBienestar'

describe('SeccionBienestar', () => {
  it('muestra el título «El bienestar»', () => {
    render(<SeccionBienestar />)
    expect(
      screen.getByRole('heading', { name: 'El bienestar' })
    ).toBeInTheDocument()
  })

  it('la sección tiene el id «bienestar»', () => {
    render(<SeccionBienestar />)
    expect(document.getElementById('bienestar')).toBeInTheDocument()
  })

  it('muestra un elemento por cada beneficio', () => {
    render(<SeccionBienestar />)
    const titulos = screen.getAllByRole('heading', { level: 3 })
    expect(titulos).toHaveLength(beneficios.length)
  })

  it('muestra los cinco beneficios en el orden correcto', () => {
    render(<SeccionBienestar />)
    const titulos = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titulos).toEqual([
      'Expresión',
      'Autoestima',
      'Calma',
      'Creatividad',
      'Autoconocimiento',
    ])
  })

  it('muestra la descripción de cada beneficio', () => {
    render(<SeccionBienestar />)
    beneficios.forEach((beneficio) => {
      expect(screen.getByText(beneficio.descripcion)).toBeInTheDocument()
    })
  })

  it('muestra el párrafo de cierre', () => {
    render(<SeccionBienestar />)
    expect(
      screen.getByText(/El arte acompaña/i)
    ).toBeInTheDocument()
  })

  it('no ofrece un botón de contacto', () => {
    render(<SeccionBienestar />)
    expect(screen.queryByRole('link', { name: 'Escribime' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Escribirme' })).not.toBeInTheDocument()
  })

  it('cada beneficio muestra un ícono y no un número', () => {
    render(<SeccionBienestar />)
    const items = screen.getAllByRole('listitem')
    items.forEach((item) => {
      expect(item.querySelector('svg')).toBeInTheDocument()
    })
    expect(screen.queryByText('01')).not.toBeInTheDocument()
    expect(screen.queryByText('05')).not.toBeInTheDocument()
  })

  it('los items de la lista no tienen clase de animación de elevación', () => {
    render(<SeccionBienestar />)
    const items = screen.getAllByRole('listitem')
    items.forEach((item) => {
      expect(item.className).not.toMatch(/tarjeta-recurso/)
    })
  })
})
