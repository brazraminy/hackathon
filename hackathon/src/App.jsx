import { useState } from "react";
import "./App.css";

// Opções da primeira tela. Troque os textos pelos seus.
const OPCOES = [
  { id: "Meu", rotulo: "Opção 1" },
  { id: "opcao2", rotulo: "Opção 2" },
  { id: "opcao3", rotulo: "Opção 3" },
];

function TelaInicial({ onEscolher }) {
  return (
    <main className="tela">
      <header className="topo">
        <h1 className="titulo-topo">AJ1</h1>
      </header>
      <section className="centro">
        <h2 className="titulo-central">Meu Futuro Yoke</h2>
        <h3>yujuiyu</h3>

        <div className="botoes">
          {OPCOES.map((opcao) => (
            <button
              key={opcao.id}
              type="button"
              className="botao-quadrado"
              onClick={() => onEscolher(opcao)}
            >
              {opcao.rotulo}
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

// Tela provisória: serve de modelo para as próximas telas.
function TelaSeguinte({ opcao, onVoltar, onConcluir }) {
  return (
    <main className="tela">
      <header className="topo">
        <h1 className="titulo-topo">{opcao.rotulo.toUpperCase()}</h1>
      </header>

      <section className="centro">
        <h2 className="titulo-central">Segunda tela</h2>

        {/* Coloque aqui os campos do formulário */}

        <div className="acoes">
          <button type="button" className="botao-texto" onClick={onVoltar}>
            Voltar
          </button>
          <button type="button" className="botao-principal" onClick={onConcluir}>
            Continuar
          </button>
        </div>
      </section>
    </main>
  );
}

// Tela provisória final: troque pela próxima tela do seu formulário.
function TelaFinal({ onRecomecar }) {
  return (
    <main className="tela">
      <header className="topo">
        <h1 className="titulo-topo">CONCLUÍDO</h1>
      </header>

      <section className="centro">
        <h2 className="titulo-central">Terceira tela</h2>
        <button type="button" className="botao-principal" onClick={onRecomecar}>
          Recomeçar
        </button>
      </section>
    </main>
  );
}

export default function App() {
  const [tela, setTela] = useState("inicial");
  const [dados, setDados] = useState({});

  function escolher(opcao) {
    setDados((anterior) => ({ ...anterior, opcao }));
    setTela("segunda");
  }

  function recomecar() {
    setDados({});
    setTela("inicial");
  }

  if (tela === "segunda" && dados.opcao) {
    return (
      <TelaSeguinte
        opcao={dados.opcao}
        onVoltar={() => setTela("inicial")}
        onConcluir={() => setTela("terceira")}
      />
    );
  }

  if (tela === "terceira") {
    return <TelaFinal onRecomecar={recomecar} />;
  }

  return <TelaInicial onEscolher={escolher} />;
}
