import { useEffect, useState } from 'react'

function Cronometro() {
  const [segundos, setSegundos] = useState(0)
  useEffect(() => { const timer = setInterval(() => setSegundos((valor) => valor + 1), 1000); return () => clearInterval(timer) }, [])
  return <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-right shadow-sm"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Página aberta há</p><p className="mt-1 text-xl font-bold text-indigo-500">{segundos}s</p></div>
}

export default Cronometro
