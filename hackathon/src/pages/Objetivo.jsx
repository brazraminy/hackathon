import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function Objetivo() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const [aba, setAba] = useState('rendimento')
  const [rendimento, setRendimento] = useState('10')
  const [valorTotal, setValorTotal] = useState('')

  const continuar = () => {
    navigate('/sucessao', {
      state: { ...state, aba, rendimento, valorTotal },
    })
  }

  return (
    <div className="card">
      <header className="topo">
        <button className="voltar" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <span className="topo-centro">Yoke Seguros</span>
      </header>

      <div className="passos">
        <span className="ativo" /><span /><span /><span />
      </div>

      <h2 className="chamada">Qual é o seu objetivo?</h2>

      <div className="abas">
        <button className={aba === 'rendimento' ? 'aba ativa' : 'aba'} onClick={() => setAba('rendimento')}>
          Rendimento Anual
        </button>
        <button className={aba === 'total' ? 'aba ativa' : 'aba'} onClick={() => setAba('total')}>
          Valor Total
        </button>
      </div>

      {aba === 'rendimento' ? (
        <>
          <p className="pergunta">Quanto você espera que seu dinheiro renda por ano?</p>
          <div className="campo-sufixo">
            <input type="number" value={rendimento} onChange={(e) => setRendimento(e.target.value)} />
            <span>%</span>
          </div>
          <p className="dica">Ex: 10% ao ano é um bom rendimento, parecido com o CDI hoje.</p>
        </>
      ) : (
        <>
          <p className="pergunta">Qual valor total você quer acumular?</p>
          <div className="campo-sufixo">
            <input type="number" value={valorTotal} onChange={(e) => setValorTotal(e.target.value)} placeholder="0,00" />
            <span>R$</span>
          </div>
          <p className="dica">Ex: 10% ao ano é um bom redimento, parecido com o CDI hoje</p>
        </>
      )}

      <button className="continuar rodape" onClick={continuar}>Continuar</button>
    </div>
  )
}