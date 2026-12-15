import { useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, MoreVertical, Banknote, Wallet } from 'lucide-react'

const planos = [
  {
    id: 'futuro-tranquilo',
    selo: 'MAIS POPULAR',
    nome: 'Plano Futuro Tranquilo',
    descricao: 'Acumule mais com flexibilidade e segurança para o seu futuro.',
    contribuicao: 150,
    valorFinal: 250000,
  },
  {
    id: 'renda-garantida',
    selo: 'MELHOR CUSTO-BENEFÍCIO',
    nome: 'Plano Renda Garantida',
    descricao: 'Garanta uma renda mensal vitalícia ao se aposentar.',
    contribuicao: 200,
    valorFinal: 300000,
  },
]

const moeda = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Recomendacoes() {
  const navigate = useNavigate()
  const { state } = useLocation()

  const idade = state?.idade || 35
  const contribuicao = 150

  return (
    <div className="card">
      <header className="topo">
        <button className="voltar" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <span className="topo-centro sem-margem">Resultados para você</span>
        <button className="voltar" aria-label="Mais opções">
          <MoreVertical size={20} />
        </button>
      </header>

      <p className="resumo">
        Sua simulação para <strong>{idade} anos</strong>, contribuindo{' '}
        <strong>R$ {contribuicao}/mês</strong> para se aposentar.
      </p>

      {planos.map((plano) => (
        <section key={plano.id} className="plano">
          <span className="selo">{plano.selo}</span>
          <h3>{plano.nome}</h3>
          <p className="plano-desc">{plano.descricao}</p>

          <div className="info">
            <span className="icone-info"><Banknote size={20} /></span>
            <div>
              <small>Contribuição Mensal</small>
              <strong>{moeda(plano.contribuicao)}</strong>
            </div>
          </div>

          <div className="info">
            <span className="icone-info"><Wallet size={20} /></span>
            <div>
              <small>Valor ao se aposentar</small>
              <strong>{moeda(plano.valorFinal)}</strong>
            </div>
          </div>

          <button className="detalhes">Ver Detalhes</button>
        </section>
      ))}

      <button className="contratar" onClick= {() => navigate('/cadastro')}> Quero contratar</button>
    </div>
  )
}