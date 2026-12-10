import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Planeje() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [form, setForm] = useState({ idade: '', tempo: '', renda: '' })

  const atualizar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const continuar = () => {
    console.log('Objetivo:', state?.objetivo, 'Dados:', form)
    // aqui depois você navega para a etapa 2
  }

  return (
    <div className="card">
      <header className="topo">
        <button className="voltar" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <span>Planeje seu futuro</span>
      </header>

      <p className="etapa">Etapa 1 de 3</p>
      <div className="barra"><div style={{ width: '33%' }} /></div>

      <h2 className="chamada">Para começar, precisamos te conhecer melhor.</h2>

      <label>Quantos anos você tem hoje?
        <input name="idade" type="number" placeholder="Ex: 35" value={form.idade} onChange={atualizar} />
      </label>

      <label>Há quanto tempo você contribui?
        <input name="tempo" type="number" placeholder="Ex: 5 anos" value={form.tempo} onChange={atualizar} />
      </label>

      <label>Quanto você gostaria de receber por mês no futuro?
        <input name="renda" type="number" placeholder="R$ 0,00" value={form.renda} onChange={atualizar} />
      </label>

      <button className="continuar" onClick={continuar}>Continuar</button>
    </div>
  )
}