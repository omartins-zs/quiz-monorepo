import { useEffect, useState } from 'react';
import { RankingCard } from '../components/RankingCard';
import { api } from '../lib/api';
import { createEcho } from '../lib/echo';

export function RankingScreen() {
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    api.get('/ranking').then(({ data }) => setRanking(data));

    const echo = createEcho();

    echo.channel('quiz-ranking')
      .listen('RankingAtualizado', (event) => {
        setRanking(event.ranking);
      });

    return () => {
      echo.leave('quiz-ranking');
      echo.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#133149_0%,#09111f_45%,#05070c_100%)] px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <header className="rounded-[36px] border border-white/10 bg-white/5 p-8 text-center backdrop-blur">
          <p className="text-sm uppercase tracking-[0.45em] text-cyan-200">Ranking ao vivo</p>
          <h1 className="mt-4 text-5xl font-black text-white sm:text-6xl">🏆 Ranking</h1>
          <p className="mt-4 text-slate-300">Atualizacao automatica via WebSocket.</p>
        </header>

        <section className="mt-8 space-y-4">
          {ranking.map((jogador, index) => (
            <RankingCard key={jogador.id ?? `${jogador.nome}-${index}`} jogador={jogador} posicao={index} />
          ))}
        </section>
      </div>
    </main>
  );
}
