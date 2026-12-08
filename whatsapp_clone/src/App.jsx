import { Routes, Route } from 'react-router'
import HomeScreen from './Screens/HomeScreen'
import MessageScreen from './Screens/MessageScreen'
import NotFoundScreen from './Screens/NotFoundScreen'

function App() {
  return (
    <Routes>
      {/* Lista de contactos sin chat seleccionado */}
      <Route path='/' element={<HomeScreen />} />
      {/* Chat con un contacto */}
      <Route path='/contacto/:id' element={<MessageScreen />} />
      {/* Cualquier otra ruta: 404 / en construccion */}
      <Route path='*' element={<NotFoundScreen />} />
    </Routes>
  )
}
export default App
