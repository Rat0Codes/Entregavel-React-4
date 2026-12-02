import { useState } from 'react'

function FormularioTarefa({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  function enviarFormulario(event) { event.preventDefault(); if (texto.trim() === '') return; onAdicionar(texto.trim()); setTexto('') }
  return <section className="rounded-3xl bg-ink p-6 text-white shadow-card"><p className="text-sm font-semibold text-mint">Parte 1 · estado no pai</p><h2 className="mt-3 text-2xl font-bold">Adicionar uma tarefa</h2><p className="mt-2 text-sm leading-6 text-slate-400">Este filho recebe a função onAdicionar do App por props.</p><form onSubmit={enviarFormulario} className="mt-8"><label htmlFor="tarefa" className="mb-2 block text-sm font-medium text-slate-300">O que você precisa fazer?</label><input id="tarefa" value={texto} onChange={(event) => setTexto(event.target.value)} placeholder="Ex: revisar o README" className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm outline-none placeholder:text-slate-500 focus:border-mint" /><button type="submit" className="mt-3 w-full rounded-xl bg-mint px-4 py-3 font-bold text-ink hover:bg-emerald-200">Adicionar tarefa</button></form></section>
}

export default FormularioTarefa
