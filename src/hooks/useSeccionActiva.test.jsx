import { act, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { useSeccionActiva } from './useSeccionActiva'

const IDS = ['bienestar', 'contacto']

function Pagina() {
  const activa = useSeccionActiva(IDS)
  return (
    <div>
      <p data-testid="activa">{activa ?? ''}</p>
      <section id="bienestar">Bienestar</section>
      <section id="contacto">Contacto</section>
    </div>
  )
}

describe('useSeccionActiva', () => {
  let observador

  afterEach(() => {
    delete globalThis.IntersectionObserver
  })

  it('marca Contacto cuando ocupa al menos un 30 % y El bienestar ya no llega a ese umbral', () => {
    globalThis.IntersectionObserver = class {
      constructor(callback) {
        this.callback = callback
        observador = this
      }

      observe() {}

      disconnect() {}

      emitir(id, ratio) {
        this.callback([
          {
            target: { id },
            isIntersecting: ratio > 0,
            intersectionRatio: ratio,
          },
        ])
      }
    }

    render(<Pagina />)

    act(() => {
      observador.emitir('bienestar', 0.6)
    })
    expect(screen.getByTestId('activa')).toHaveTextContent('bienestar')

    act(() => {
      observador.emitir('contacto', 0.05)
    })
    expect(screen.getByTestId('activa')).toHaveTextContent('bienestar')

    act(() => {
      observador.emitir('contacto', 0.4)
    })
    expect(screen.getByTestId('activa')).toHaveTextContent('bienestar')

    act(() => {
      observador.emitir('bienestar', 0.1)
    })
    expect(screen.getByTestId('activa')).toHaveTextContent('contacto')
  })
})
