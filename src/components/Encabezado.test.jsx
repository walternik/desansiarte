import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import * as seccionActiva from '../hooks/useSeccionActiva'
import { Encabezado } from './Encabezado'

// useSeccionActiva depende de IntersectionObserver. En jsdom no existe, por lo
// que el hook devuelve null; eso es suficiente para estas pruebas estructurales.

describe('Encabezado', () => {
  it('muestra el logo con el texto alternativo correcto', () => {
    render(<Encabezado />)
    expect(screen.getByAltText('Desansiarte — arteterapia')).toBeInTheDocument()
  })

  it('el logo enlaza a #inicio', () => {
    render(<Encabezado />)
    const logoLink = screen.getByRole('link', { name: /desansiarte — arteterapia, ir al inicio/i })
    expect(logoLink).toHaveAttribute('href', '#inicio')
  })

  it('muestra los cuatro enlaces de navegación con sus href', () => {
    render(<Encabezado />)
    const esperados = [
      { etiqueta: 'Inicio', href: '#inicio' },
      { etiqueta: 'La propuesta', href: '#propuesta' },
      { etiqueta: 'El bienestar', href: '#bienestar' },
      { etiqueta: 'Contacto', href: '#contacto' },
    ]

    // En escritorio hay una <nav> y en móvil puede haber otra (si el menú está
    // abierto). Tomamos los primeros cuatro enlaces que tengan los hrefs esperados.
    esperados.forEach(({ etiqueta, href }) => {
      const enlace = screen.getAllByRole('link', { name: etiqueta })[0]
      expect(enlace).toHaveAttribute('href', href)
    })
  })

  it('el botón de menú tiene aria-label accesible', () => {
    render(<Encabezado />)
    const boton = screen.getByRole('button', { name: /abrir menú/i })
    expect(boton).toBeInTheDocument()
  })

  it('el botón de menú empieza con aria-expanded="false"', () => {
    render(<Encabezado />)
    const boton = screen.getByRole('button', { name: /abrir menú/i })
    expect(boton).toHaveAttribute('aria-expanded', 'false')
  })

  it('abre el menú móvil al hacer clic en el botón y cambia aria-expanded a true', async () => {
    const user = userEvent.setup()
    render(<Encabezado />)

    const boton = screen.getByRole('button', { name: /abrir menú/i })
    await user.click(boton)

    expect(boton).toHaveAttribute('aria-expanded', 'true')
    // El menú móvil ahora debe contener los cuatro enlaces
    const menuMovil = document.getElementById('menu-movil')
    expect(menuMovil).toBeInTheDocument()
    expect(within(menuMovil).getAllByRole('link')).toHaveLength(4)
  })

  it('cierra el menú al elegir un enlace', async () => {
    const user = userEvent.setup()
    render(<Encabezado />)

    // Abrir el menú
    await user.click(screen.getByRole('button', { name: /abrir menú/i }))
    expect(screen.getByRole('button', { name: /cerrar menú/i })).toBeInTheDocument()

    // Elegir el primer enlace del menú móvil
    const menuMovil = document.getElementById('menu-movil')
    const primerEnlace = within(menuMovil).getAllByRole('link')[0]
    await user.click(primerEnlace)

    // El menú se cierra: el botón vuelve a mostrar "Abrir menú"
    expect(screen.getByRole('button', { name: /abrir menú/i })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
    expect(document.getElementById('menu-movil')).not.toBeInTheDocument()
  })

  it('el enlace activo se ve como botón relleno y el resto sin subrayado', () => {
    const espia = vi.spyOn(seccionActiva, 'useSeccionActiva').mockReturnValue('contacto')
    render(<Encabezado />)

    const contacto = screen.getAllByRole('link', { name: 'Contacto' })[0]
    expect(contacto).toHaveAttribute('aria-current', 'true')
    expect(contacto.className).toContain('bg-violeta')
    expect(contacto.className).toContain('rounded-lg')
    expect(contacto.className).not.toContain('underline')

    const inicio = screen.getAllByRole('link', { name: 'Inicio' })[0]
    expect(inicio.className).toContain('rounded-lg')
    expect(inicio.className).not.toContain('bg-violeta')
    expect(inicio.className).not.toContain('underline')
    espia.mockRestore()
  })

  it('el botón de menú referencia al menú móvil con aria-controls cuando está abierto', async () => {
    const user = userEvent.setup()
    render(<Encabezado />)

    await user.click(screen.getByRole('button', { name: /abrir menú/i }))

    const boton = screen.getByRole('button', { name: /cerrar menú/i })
    expect(boton).toHaveAttribute('aria-controls', 'menu-movil')
    expect(document.getElementById('menu-movil')).toBeInTheDocument()
  })
})
