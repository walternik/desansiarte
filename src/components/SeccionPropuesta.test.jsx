import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { recursos } from '../data/propuesta'
import { SeccionPropuesta } from './SeccionPropuesta'

describe('SeccionPropuesta', () => {
  it('muestra el título «La propuesta»', () => {
    render(<SeccionPropuesta />)
    expect(
      screen.getByRole('heading', { name: 'La propuesta' })
    ).toBeInTheDocument()
  })

  it('muestra la introducción', () => {
    render(<SeccionPropuesta />)
    expect(
      screen.getByText(/proceso creativo/i)
    ).toBeInTheDocument()
  })

  it('muestra una tarjeta por cada recurso', () => {
    render(<SeccionPropuesta />)
    const titulos = screen.getAllByRole('heading', { level: 3 })
    expect(titulos).toHaveLength(recursos.length)
  })

  it('muestra las cuatro tarjetas en el orden definido', () => {
    render(<SeccionPropuesta />)
    const titulos = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(titulos).toEqual([
      'Pintura',
      'Collage y modelado',
      'Escritura',
      'Música y movimiento',
    ])
  })

  it('cada tarjeta tiene una imagen con texto alternativo', () => {
    render(<SeccionPropuesta />)
    recursos.forEach((recurso) => {
      expect(screen.getByAltText(recurso.alt)).toBeInTheDocument()
    })
  })

  it('cada tarjeta muestra su descripción', () => {
    render(<SeccionPropuesta />)
    recursos.forEach((recurso) => {
      expect(screen.getByText(recurso.descripcion)).toBeInTheDocument()
    })
  })

  it('el crédito de cada foto está en el title de la imagen', () => {
    render(<SeccionPropuesta />)
    recursos.forEach((recurso) => {
      expect(screen.getByAltText(recurso.alt)).toHaveAttribute(
        'title',
        `Foto: ${recurso.credito}, ${recurso.licencia} (recorte)`,
      )
    })
    expect(screen.queryByRole('link', { name: recursos[0].credito })).not.toBeInTheDocument()
  })

  it('la sección tiene el id «propuesta»', () => {
    render(<SeccionPropuesta />)
    expect(document.getElementById('propuesta')).toBeInTheDocument()
  })
})
