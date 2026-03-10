import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

export function EntradaScreen() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: '', apelido: '' });
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function entrar(event) {
    event.preventDefault();
    setCarregando(true);
    setErro('');

    try {
      const { data } = await api.post('/jogadores', form);
      localStorage.setItem('quiz.jogador', JSON.stringify(data));
      navigate('/perguntas');
    } catch (error) {
      setErro(error.response?.data?.message || 'Nao foi possivel entrar no quiz.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#14304a_0%,#09111f_48%,#05070c_100%)] px-4 py-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-200">Quiz em tempo real</p>
          <h1 className="mt-4 text-5xl font-black leading-none text-white">Entre e responda pelo celular.</h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Interface simples, mobile first e pensada para eventos com ranking ao vivo.
          </p>

          <form onSubmit={entrar} className="mt-10 space-y-4">
            <input
              value={form.nome}
              onChange={(event) => setForm({ ...form, nome: event.target.value })}
              placeholder="Seu nome"
              className="w-full rounded-[22px] border border-white/10 bg-slate-950/80 px-5 py-4 text-white"
              required
            />
            <input
              value={form.apelido}
              onChange={(event) => setForm({ ...form, apelido: event.target.value })}
              placeholder="Apelido no ranking"
              className="w-full rounded-[22px] border border-white/10 bg-slate-950/80 px-5 py-4 text-white"
            />

            {erro ? <div className="rounded-2xl bg-rose-400/15 px-4 py-3 text-rose-200">{erro}</div> : null}

            <button
              type="submit"
              disabled={carregando}
              className="w-full rounded-[22px] bg-emerald-300 px-6 py-4 text-lg font-black text-slate-950 transition hover:translate-y-[-2px] disabled:opacity-60"
            >
              {carregando ? 'Entrando...' : 'Entrar no Quiz'}
            </button>
          </form>
        </section>

        <aside className="rounded-[36px] border border-white/10 bg-gradient-to-br from-cyan-300/15 via-emerald-300/10 to-amber-300/10 p-8">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-100">Como funciona</p>
          <div className="mt-8 space-y-5 text-slate-100">
            <div className="rounded-[24px] bg-black/20 p-5">1. Entre com nome e apelido</div>
            <div className="rounded-[24px] bg-black/20 p-5">2. Responda as perguntas</div>
            <div className="rounded-[24px] bg-black/20 p-5">3. Veja o ranking atualizando ao vivo</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
