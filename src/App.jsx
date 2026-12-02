import { useEffect, useState } from 'react'
import FormularioTarefa from './components/FormularioTarefa'
import ListaTarefas from './components/ListaTarefas'
import Cronometro from './components/Cronometro'

const tarefasIniciais = [{ id: 1, texto: 'Estudar lifting state up', feita: true }, { id: 2, texto: 'Criar o gerenciador de tarefas', feita: false }]

function App() {
  // O estado fica no pai para os componentes irmãos compartilharem os dados.
  const [tarefas, setTarefas] = useState(tarefasIniciais)
  const tarefasPendentes = tarefas.filter((tarefa) => !tarefa.feita).length

  useEffect(() => {
    document.title = `${tarefasPendentes} tarefas pendentes`
  }, [tarefasPendentes])

  function adicionarTarefa(texto) {
    setTarefas([...tarefas, { id: Date.now(), texto, feita: false }])
  }

  function mudarTarefa(id) {
    setTarefas(tarefas.map((tarefa) => tarefa.id === id ? { ...tarefa, feita: !tarefa.feita } : tarefa))
  }

  function removerTarefa(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  return <main className="min-h-screen px-5 py-10 sm:py-16"><div className="mx-auto max-w-4xl">
    <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-500">Entregável 04 · React</p><h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">Minhas tarefas<span className="text-indigo-500">.</span></h1><p className="mt-3 max-w-xl text-slate-500">Uma lista simples para praticar estado compartilhado entre componentes.</p></div><Cronometro /></header>
    <div className="grid gap-6 md:grid-cols-[1fr_1.25fr]"><FormularioTarefa onAdicionar={adicionarTarefa} /><ListaTarefas tarefas={tarefas} onMudar={mudarTarefa} onRemover={removerTarefa} /></div>
    <footer className="mt-10 border-t border-slate-200 pt-5 text-sm text-slate-400">{tarefasPendentes} {tarefasPendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'} · Dados controlados pelo componente App</footer>
  </div></main>
}

export default App
