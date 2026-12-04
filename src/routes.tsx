import { Route, Routes } from 'react-router-dom'
import Conversa from './pages/Conversa'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const Rotas = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/conversa" element={<Conversa />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
)

export default Rotas
