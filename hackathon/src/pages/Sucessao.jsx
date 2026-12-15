import { useNavigate } from 'react-router-dom'
import { ArrowLeft, TreeDeciduous } from 'lucide-react'
<div className='ilustrucao'>
<img src='/foto.png' alt='minha foto' />
</div>

export default function Sucessao() {
  const navigate = useNavigate()

  return (
    <div className="card">
      <header className="topo">
        <button className="voltar" onClick={() => navigate(-1)}><ArrowLeft size={20} /></button>
        <span className="topo-centro">Sucessão</span>
      </header>

      <div className="ilustracao">
        <TreeDeciduous size={120} strokeWidth={1.2} />
      </div>

      <h2 className="chamada centro">Deixe segurança para sua família</h2>
      <p className="texto">
        Com a Yoke, seu dinheiro pode virar uma herança para quem você ama, e você ainda tem liberdade para usar se precisar.
      </p>

      <button className="continuar rodape" onClick={() => navigate('/recomendacoes')}>
        Ver Recomendações
      </button>
    </div>
  )
}