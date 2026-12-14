import { Encabezado } from './components/Encabezado'
import { SeccionInicio } from './components/SeccionInicio'
import { SeccionPropuesta } from './components/SeccionPropuesta'
import { SeccionBienestar } from './components/SeccionBienestar'
import { SeccionContacto } from './components/SeccionContacto'
import { PieDePagina } from './components/PieDePagina'

function App() {
  return (
    <>
      <Encabezado />
      <main>
        <SeccionInicio />
        <SeccionPropuesta />
        <SeccionBienestar />
        <SeccionContacto />
      </main>
      <PieDePagina />
    </>
  )
}

export default App
