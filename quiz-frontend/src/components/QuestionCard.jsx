export function QuestionCard({ pergunta, onResponder, carregando }) {
  const cores = ['bg-sky-300', 'bg-emerald-300', 'bg-amber-300', 'bg-rose-300'];

  return (
    <section className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-sky-900/20 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-200">Pergunta</p>
      <h1 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">
        {pergunta.pergunta}
      </h1>

      <div className="mt-8 grid gap-4">
        {pergunta.alternativas.map((alternativa, index) => (
          <button
            key={alternativa.id}
            disabled={carregando}
            onClick={() => onResponder(alternativa.id)}
            className={`rounded-[24px] px-5 py-4 text-left text-lg font-bold text-slate-950 transition hover:scale-[1.01] disabled:opacity-60 ${cores[index % cores.length]}`}
          >
            {alternativa.texto}
          </button>
        ))}
      </div>
    </section>
  );
}
