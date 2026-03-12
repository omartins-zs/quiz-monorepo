import { Head, router } from '@inertiajs/react';
import { ChevronRight, RadioTower, ShieldCheck, Smartphone, Trophy } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api';
import { getHttpErrorMessage } from '@/lib/http-error';

export default function QuizEntry() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [erro, setErro] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const dados = window.localStorage.getItem('quiz-player-form');

        if (!dados) {
            return;
        }

        try {
            const jogador = JSON.parse(dados);
            setNome(jogador.nome ?? '');
            setEmail(jogador.email ?? '');
            setTelefone(jogador.telefone ?? '');
        } catch {
            window.localStorage.removeItem('quiz-player-form');
        }
    }, []);

    function formatarTelefone(valor: string) {
        const digitos = valor.replace(/\D/g, '').slice(0, 11);

        if (digitos.length <= 2) return digitos;
        if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
        if (digitos.length <= 10) return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
        return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
    }

    const dadosValidos =
        nome.trim().length >= 3 &&
        /\S+@\S+\.\S+/.test(email.trim()) &&
        telefone.replace(/\D/g, '').length >= 10;

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();
        setErro('');

        if (!dadosValidos) {
            setErro('Preencha nome, e-mail e telefone corretamente para entrar no quiz.');
            return;
        }

        setLoading(true);

        try {
            const response = await api.post('/jogadores', { nome, email, telefone });
            window.localStorage.setItem('quiz-player', JSON.stringify(response.data));
            window.localStorage.setItem('quiz-player-form', JSON.stringify({ nome, email, telefone }));
            window.localStorage.setItem('quiz-attempt-active', 'true');
            window.localStorage.setItem('quiz-attempt-started-at', String(Date.now()));
            router.visit('/perguntas');
        } catch (error: any) {
            setErro(getHttpErrorMessage(error, 'Nao foi possivel entrar no quiz agora.'));
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Head title="Entrada" />
            <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,#12314d_0%,#07111e_48%,#030712_100%)] px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                    <section className="space-y-6 text-white">
                        <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/15 bg-cyan-400/10 px-4 py-2 text-cyan-100 backdrop-blur">
                            <RadioTower className="size-4" />
                            <span className="text-[11px] font-semibold uppercase tracking-[0.4em] sm:text-xs">
                                Quiz ao vivo
                            </span>
                        </div>

                        <div className="space-y-4">
                            <h1 className="max-w-3xl text-[clamp(2.2rem,6vw,5.6rem)] font-black leading-none text-white">
                                Entre, responda rapido e acompanhe o placar em tempo real.
                            </h1>
                            <p className="max-w-2xl text-[clamp(1rem,2.2vw,1.35rem)] text-slate-300">
                                Cadastro simples, tentativa controlada por e-mail e resultado pronto para telão e evento.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                            <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                                <CardContent className="space-y-3 p-5">
                                    <Smartphone className="size-5 text-cyan-200" />
                                    <div className="text-sm text-slate-300">Acesso rapido pelo celular</div>
                                </CardContent>
                            </Card>
                            <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                                <CardContent className="space-y-3 p-5">
                                    <Trophy className="size-5 text-amber-300" />
                                    <div className="text-sm text-slate-300">Ranking exibido em tempo real</div>
                                </CardContent>
                            </Card>
                            <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                                <CardContent className="space-y-3 p-5">
                                    <ShieldCheck className="size-5 text-emerald-300" />
                                    <div className="text-sm text-slate-300">Ate 3 tentativas por e-mail</div>
                                </CardContent>
                            </Card>
                        </div>
                    </section>

                    <Card className="border-white/10 bg-white/8 text-white shadow-2xl shadow-cyan-950/25 backdrop-blur-xl">
                        <CardContent className="p-5 sm:p-7 lg:p-8">
                            <div className="mb-6 space-y-2">
                                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200">
                                    Entrar no jogo
                                </p>
                                <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-black text-white">
                                    Preencha seus dados
                                </h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-200">Nome</label>
                                    <Input
                                        value={nome}
                                        onChange={(event) => setNome(event.target.value)}
                                        placeholder="Digite seu nome"
                                        className="h-12 border-white/10 bg-slate-950/60 text-white placeholder:text-slate-500"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-200">E-mail</label>
                                    <Input
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        placeholder="voce@empresa.com"
                                        type="email"
                                        className="h-12 border-white/10 bg-slate-950/60 text-white placeholder:text-slate-500"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-200">Telefone</label>
                                    <Input
                                        value={telefone}
                                        onChange={(event) => setTelefone(formatarTelefone(event.target.value))}
                                        placeholder="(00) 00000-0000"
                                        inputMode="tel"
                                        className="h-12 border-white/10 bg-slate-950/60 text-white placeholder:text-slate-500"
                                    />
                                </div>

                                {erro ? (
                                    <Alert className="border-rose-400/30 bg-rose-500/10 text-rose-100">
                                        <AlertDescription>{erro}</AlertDescription>
                                    </Alert>
                                ) : null}

                                <Button
                                    type="submit"
                                    disabled={loading || !dadosValidos}
                                    className="h-13 w-full bg-emerald-300 text-base font-bold text-slate-950 hover:bg-emerald-200"
                                >
                                    {loading ? 'Entrando...' : 'Entrar no quiz'}
                                    <ChevronRight className="ml-2 size-4" />
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </>
    );
}
