import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/Inicio'
import Planeje from './pages/Planeje'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/planeje" element={<Planeje />} />
    </Routes>
  )
}