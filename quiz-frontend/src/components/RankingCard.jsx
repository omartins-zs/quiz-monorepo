const medals = ['🥇', '🥈', '🥉'];

export function RankingCard({ jogador, posicao }) {
  const destaque =
    posicao === 0
      ? 'border-yellow-300/40 bg-yellow-300/10'
      : posicao === 1
        ? 'border-slate-300/30 bg-slate-200/10'
        : posicao === 2
          ? 'border-orange-400/30 bg-orange-300/10'
          : 'border-white/10 bg-white/5';

  return (
    <div className={`flex items-center justify-between rounded-[28px] border px-5 py-4 transition duration-500 ${destaque}`}>
      <div className="flex items-center gap-4">
        <span className="text-2xl">{medals[posicao] ?? `#${posicao + 1}`}</span>
        <span className="text-lg font-bold text-white">{jogador.nome}</span>
      </div>
      <strong className="text-yellow-200">{jogador.pontos} pts</strong>
    </div>
  );
}
