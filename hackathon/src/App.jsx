import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Planeje from './pages/Planeje'
import Objetivo from './pages/Objetivo'
import Sucessao from './pages/Sucessao'
import Recomendacoes from './pages/Recomendacoes'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/planeje" element={<Planeje />} />
      <Route path="/objetivo" element={<Objetivo />} />
      <Route path="/sucessao" element={<Sucessao />} />
      <Route path="/recomendacoes" element={<Recomendacoes />} />
    </Routes>
  )
}