import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuestionCard } from '../components/QuestionCard';
import { api } from '../lib/api';

export function PerguntasScreen() {
  const navigate = useNavigate();
  const [perguntas, setPerguntas] = useState([]);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    api.get('/perguntas').then(({ data }) => setPerguntas(data));
  }, []);

  async function responder(alternativaId) {
    const jogador = JSON.parse(localStorage.getItem('quiz.jogador') || '{}');
    const pergunta = perguntas[indiceAtual];

    if (!jogador.id || !pergunta) {
      return;
    }

    setCarregando(true);

    try {
      const { data } = await api.post('/responder', {
        jogador_id: jogador.id,
        pergunta_id: pergunta.id,
        alternativa_id: alternativaId
      });

      setFeedback(data.correta ? `Acertou! +${data.pontos} pontos` : 'Resposta enviada.');

      window.setTimeout(() => {
        if (indiceAtual + 1 < perguntas.length) {
          setIndiceAtual((valor) => valor + 1);
          setFeedback('');
        } else {
          navigate('/ranking');
        }
      }, 900);
    } catch (error) {
      setFeedback(error.response?.data?.message || 'Nao foi possivel registrar a resposta.');
    } finally {
      setCarregando(false);
    }
  }

  const perguntaAtual = perguntas[indiceAtual];

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#09111f_0%,#111827_100%)] px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Perguntas</p>
          <button onClick={() => navigate('/ranking')} className="text-sm text-cyan-200">Ver ranking</button>
        </div>

        {perguntaAtual ? (
          <QuestionCard pergunta={perguntaAtual} onResponder={responder} carregando={carregando} />
        ) : (
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 text-white">
            Carregando perguntas...
          </div>
        )}

        {feedback ? (
          <div className="mt-6 rounded-[24px] border border-emerald-300/20 bg-emerald-300/10 px-5 py-4 text-emerald-100">
            {feedback}
          </div>
        ) : null}
      </div>
    </main>
  );
}
