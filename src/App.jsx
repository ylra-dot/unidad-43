import { Dias } from './componentes/Dias' 
import './App.css'

function App() {
  const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo']

  return (
    <>
      <h1>dias de la semana </h1>
      {dias.map((pepito) => (
        <Dias dias={pepito} />
      ))}
    </>
  )
}
export default App
