import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { contacto } from '../data/contacto'
import { SeccionContacto } from './SeccionContacto'

async function completarFormulario(user) {
  await user.type(screen.getByLabelText('Nombre'), 'Ana')
  await user.type(screen.getByLabelText('Correo'), 'ana@example.com')
  await user.type(screen.getByLabelText('Mensaje'), 'Quiero saber de los encuentros')
}

describe('SeccionContacto', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('la sección tiene el id «contacto»', () => {
    render(<SeccionContacto />)
    expect(document.getElementById('contacto').tagName).toBe('SECTION')
  })

  it('muestra el título y la invitación con el mail como enlace', () => {
    render(<SeccionContacto />)
    expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument()
    expect(screen.getByText(/Completá el formulario y te respondemos a la brevedad/)).toBeInTheDocument()
    const enlace = screen.getByRole('link', { name: contacto.email })
    expect(enlace).toHaveAttribute('href', `mailto:${contacto.email}`)
  })

  it('tiene nombre, correo y mensaje', () => {
    render(<SeccionContacto />)
    expect(screen.getByLabelText('Nombre')).toHaveAttribute('name', 'nombre')
    expect(screen.getByLabelText('Correo')).toHaveAttribute('name', 'email')
    expect(screen.getByLabelText('Mensaje')).toHaveAttribute('name', 'mensaje')
  })

  it('incluye un honeypot oculto llamado _gotcha', () => {
    render(<SeccionContacto />)
    const trampa = document.querySelector('input[name="_gotcha"]')
    expect(trampa).toBeInTheDocument()
    expect(trampa.closest('[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('muestra cinco dibujos inclinados, tres a la izquierda y dos a la derecha, ocultos en el teléfono', () => {
    render(<SeccionContacto />)
    const dibujos = document.querySelector('[data-dibujos-contacto]')
    expect(dibujos).toHaveClass('hidden', 'md:block')
    expect(dibujos).toHaveAttribute('aria-hidden', 'true')
    expect(dibujos).toHaveClass('pointer-events-none')

    const izquierda = dibujos.querySelector('[data-lado="izquierda"]')
    const derecha = dibujos.querySelector('[data-lado="derecha"]')
    expect(izquierda.querySelectorAll('svg')).toHaveLength(3)
    expect(derecha.querySelectorAll('svg')).toHaveLength(2)

    dibujos.querySelectorAll('svg').forEach((figura) => {
      expect(figura.getAttribute('class')).toMatch(/rotate/)
      expect(figura).toHaveClass('text-azul')
    })
  })

  it('no envía si faltan los campos y avisa en cada uno', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<SeccionContacto />)

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByText('Completá tu nombre.')).toBeInTheDocument()
    expect(screen.getByText('Completá tu correo.')).toBeInTheDocument()
    expect(screen.getByText('Escribí tu mensaje.')).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Correo')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText('Mensaje')).toHaveAttribute('aria-invalid', 'true')
  })

  it('no envía un correo sin formato y lo avisa', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<SeccionContacto />)
    await user.type(screen.getByLabelText('Nombre'), 'Ana')
    await user.type(screen.getByLabelText('Correo'), 'ana')
    await user.type(screen.getByLabelText('Mensaje'), 'Hola')

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByText('El correo no es válido.')).toBeInTheDocument()
    expect(screen.queryByText('Completá tu nombre.')).not.toBeInTheDocument()
    expect(screen.queryByText('Escribí tu mensaje.')).not.toBeInTheDocument()
  })

  it('trata los espacios como campo vacío', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<SeccionContacto />)
    await user.type(screen.getByLabelText('Nombre'), '   ')
    await user.type(screen.getByLabelText('Correo'), '   ')
    await user.type(screen.getByLabelText('Mensaje'), '   ')

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByText('Completá tu nombre.')).toBeInTheDocument()
    expect(screen.getByText('Completá tu correo.')).toBeInTheDocument()
    expect(screen.getByText('Escribí tu mensaje.')).toBeInTheDocument()
  })

  it('envía nombre, correo y mensaje a Formspree', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<SeccionContacto />)
    await completarFormulario(user)

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const [url, opciones] = fetchMock.mock.calls[0]
    expect(url).toBe('https://formspree.io/f/mvkrawrl')
    expect(opciones.method).toBe('POST')
    expect(opciones.headers.Accept).toBe('application/json')
    expect(opciones.body).toBeInstanceOf(FormData)
    expect(opciones.body.get('nombre')).toBe('Ana')
    expect(opciones.body.get('email')).toBe('ana@example.com')
    expect(opciones.body.get('mensaje')).toBe('Quiero saber de los encuentros')
    expect(opciones.body.get('_replyto')).toBe('ana@example.com')
    expect(opciones.body.get('_subject')).toBe('Consulta desde Desansiarte')
    expect(screen.getByRole('status')).toHaveTextContent(contacto.mensajeExito)
    expect(screen.queryByLabelText('Nombre')).not.toBeInTheDocument()
  })

  it('no llama a Formspree si el honeypot viene completo', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<SeccionContacto />)
    await completarFormulario(user)
    document.querySelector('input[name="_gotcha"]').value = 'soy un bot'

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByRole('status')).toHaveTextContent(contacto.mensajeExito)
  })

  it('avisa si el envío falla y conserva el formulario', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    const user = userEvent.setup()
    render(<SeccionContacto />)
    await completarFormulario(user)

    await user.click(screen.getByRole('button', { name: 'Enviar' }))

    expect(screen.getByRole('alert')).toHaveTextContent('No se pudo enviar')
    expect(screen.getByLabelText('Nombre')).toHaveValue('Ana')
  })
})
