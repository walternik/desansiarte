import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PieDePagina } from './PieDePagina'

describe('PieDePagina', () => {
  it('renderiza el logo con el texto alternativo correcto', () => {
    render(<PieDePagina />)
    expect(screen.getByAltText('Desansiarte — arteterapia')).toBeInTheDocument()
  })

  it('el enlace de Instagram es un ícono, apunta a la URL real y abre en pestaña nueva', () => {
    render(<PieDePagina />)
    const enlace = screen.getByRole('link', { name: 'Instagram' })
    expect(enlace).toHaveAttribute('href', 'https://www.instagram.com/desansiarte/')
    expect(enlace).toHaveAttribute('target', '_blank')
    expect(enlace.querySelector('svg')).toHaveAttribute('fill', 'none')
    expect(enlace).not.toHaveTextContent('Instagram')
  })

  it('el enlace de Facebook es un ícono, apunta a la URL real y abre en pestaña nueva', () => {
    render(<PieDePagina />)
    const enlace = screen.getByRole('link', { name: 'Facebook' })
    expect(enlace).toHaveAttribute(
      'href',
      'https://www.facebook.com/p/Desansiarte-Arteterapia-61593527292800/',
    )
    expect(enlace).toHaveAttribute('target', '_blank')
    expect(enlace.querySelector('svg')).toHaveAttribute('fill', 'none')
    expect(enlace).not.toHaveTextContent('Facebook')
  })

  it('el ícono de mail queda junto a Facebook, sin la dirección visible', () => {
    render(<PieDePagina />)
    const facebook = screen.getByRole('link', { name: 'Facebook' })
    const enlace = screen.getByRole('link', { name: 'Correo: desansiartesm@gmail.com' })
    expect(enlace).toHaveAttribute('href', 'mailto:desansiartesm@gmail.com')
    expect(facebook.nextElementSibling).toBe(enlace)
    expect(enlace).not.toHaveTextContent('desansiartesm@gmail.com')
    expect(screen.queryByText('desansiartesm@gmail.com')).not.toBeInTheDocument()
    expect(enlace.querySelector('svg')).toHaveAttribute('stroke', 'currentColor')
  })

  it('muestra la margarita rosa con una violeta y una azul más chicas y descentradas', () => {
    render(<PieDePagina />)
    const rosa = document.querySelector('[data-flor="margarita"]')
    const violeta = document.querySelector('[data-flor="margarita-violeta"]')
    const azul = document.querySelector('[data-flor="margarita-azul"]')
    expect(rosa.querySelector('ellipse')).toHaveClass('fill-rosa-flor')
    expect(violeta.querySelector('ellipse')).toHaveClass('fill-violeta')
    expect(azul.querySelector('ellipse')).toHaveClass('fill-azul')
    expect(violeta.nextElementSibling).toBe(rosa)
    expect(rosa.nextElementSibling).toBe(azul)
    expect(rosa).toHaveClass('h-16')
    expect(violeta).toHaveClass('h-10', '-translate-y-3')
    expect(azul).toHaveClass('h-10', 'translate-y-3')
  })

  it('no incluye ningún enlace tel: ni texto "LinkedIn"', () => {
    render(<PieDePagina />)
    const enlaces = screen.getAllByRole('link')
    enlaces.forEach((enlace) => {
      expect(enlace).not.toHaveAttribute('href', expect.stringContaining('tel:'))
    })
    expect(screen.queryByText(/linkedin/i)).not.toBeInTheDocument()
  })

  it('la última línea contiene «Desansiarte ©» y el año actual', () => {
    render(<PieDePagina />)
    const anio = new Date().getFullYear().toString()
    const copyright = screen.getByText(new RegExp(`Desansiarte ©.*${anio}`))
    expect(copyright).toBeInTheDocument()
  })

  it('el footer no usa el id contacto', () => {
    render(<PieDePagina />)
    expect(document.querySelector('footer')).not.toHaveAttribute('id', 'contacto')
  })
})
