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
      <footer id="contacto">Contacto</footer>
    </div>
  )
}

describe('useSeccionActiva', () => {
  let observador

  afterEach(() => {
    delete globalThis.IntersectionObserver
  })

  it('marca Contacto cuando el footer asoma, aunque El bienestar siga visible', () => {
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
    expect(screen.getByTestId('activa')).toHaveTextContent('contacto')

    act(() => {
      observador.emitir('contacto', 0)
    })
    expect(screen.getByTestId('activa')).toHaveTextContent('bienestar')
  })
})
