import { useNavigate } from 'react-router-dom'
import { ShieldCheck, TrendingUp, Heart } from 'lucide-react'

const opcoes = [
  { id: 'tranquilo', titulo: 'Meu Futuro Tranquilo', texto: 'Para garantir sua aposentadoria', Icone: ShieldCheck },
  { id: 'crescendo', titulo: 'Meu Dinheiro Crescendo', texto: 'Para fazer seu dinheiro render mais', Icone: TrendingUp },
  { id: 'heranca', titulo: 'Herança para Quem Você Ama', texto: 'Para proteger o futuro da sua família', Icone: Heart },
]

export default function Inicio() {
  const navigate = useNavigate()

  return (
    <div className="card">
      <h1 className="logo">AJ1</h1>
      <h2 className="titulo">Meu Futuro Yoke</h2>
      <p className="subtitulo">Olá! Para começar, conte pra gente: qual o seu maior sonho?</p>

      {opcoes.map(({ id, titulo, texto, Icone }) => (
        <button
          key={id}
          className="opcao"
          onClick={() => navigate('/planeje', { state: { objetivo: id } })}
        >
          <span className="icone"><Icone size={22} /></span>
          <strong>{titulo}</strong>
          <small>{texto}</small>
        </button>
      ))}

      <div className="passos">
        <span className="ativo" /><span /><span />
        <p>Passo 1 de 3</p>
      </div>
    </div>
  )
}