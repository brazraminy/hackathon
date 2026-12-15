import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const soNumeros = (v) => v.replace(/\D/g, '')

const mascaraCpf = (v) =>
  soNumeros(v)
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')

const mascaraTelefone = (v) =>
  soNumeros(v)
    .slice(0, 11)
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d{1,4})$/, '$1-$2')

export default function Cadastro() {
  const navigate = useNavigate()
  const [enviado, setEnviado] = useState(false)
  const [form, setForm] = useState({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    nascimento: '',
    mae: '',
    user: '',
    pwd: '',
  })

  const atualizar = (e) => {
    const { name, value } = e.target
    let valor = value
    if (name === 'cpf') valor = mascaraCpf(value)
    if (name === 'telefone') valor = mascaraTelefone(value)
    setForm({ ...form, [name]: valor })
  }

  const cadastrar = (e) => {
    e.preventDefault()
    setEnviado(true)
  }

  return (
    <div className="card">
      <header className="topo">
        <button type="button" className="voltar" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>
        <span className="topo-centro">Crie sua conta</span>
      </header>

      <form className="form-cadastro" onSubmit={cadastrar}>
        <label>
          Nome Completo
          <input name="nome" type="text" autoComplete="name" value={form.nome} onChange={atualizar} required />
        </label>

        <label>
          CPF
          <input name="cpf" type="text" inputMode="numeric" placeholder="000.000.000-00" value={form.cpf} onChange={atualizar} required />
        </label>

        <label>
          Email
          <input name="email" type="email" autoComplete="email" value={form.email} onChange={atualizar} required />
        </label>

        <label>
          Telefone
          <input name="telefone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" value={form.telefone} onChange={atualizar} required />
        </label>

        <label>
          Dt. Nascimento
          <input name="nascimento" type="date" autoComplete="bday" value={form.nascimento} onChange={atualizar} required />
        </label>

        <label>
          Nome Completo da Mãe
          <input name="mae" type="text" value={form.mae} onChange={atualizar} required />
        </label>

        <label>
          User
          <input name="user" type="text" autoComplete="username" value={form.user} onChange={atualizar} required />
        </label>

        <label>
          Senha
          <input name="pwd" type="password" autoComplete="new-password" value={form.pwd} onChange={atualizar} required />
        </label>

        <button type="submit" className="continuar">Cadastrar</button>

        {enviado && <p className="sucesso">Cadastro realizado com sucesso!</p>}

        <button type="button" className="link-conta">Já tenho uma conta</button>
      </form>
    </div>
  )
}