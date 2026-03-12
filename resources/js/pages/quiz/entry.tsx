import { Head, Link, router } from '@inertiajs/react';
import { RadioTower, Trophy } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
            <main className="min-h-screen bg-[radial-gradient(circle_at_top,#12314d_0%,#07111e_52%,#04070c_100%)] px-4 py-10">
                <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                        <CardHeader>
                            <div className="flex items-center gap-3 text-cyan-200">
                                <RadioTower className="size-5" />
                                <span className="text-xs uppercase tracking-[0.4em]">Quiz em tempo real</span>
                            </div>
                            <CardTitle className="text-4xl font-black sm:text-5xl">
                                Entre no quiz e responda pelo celular
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <Input value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Seu nome completo" />
                                <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Seu e-mail" type="email" />
                                <Input
                                    value={telefone}
                                    onChange={(event) => setTelefone(formatarTelefone(event.target.value))}
                                    placeholder="Seu telefone"
                                    inputMode="tel"
                                />
                                <p className="text-xs text-slate-400">
                                    Para responder, voce precisa informar nome, e-mail e telefone validos.
                                </p>
                                {erro ? (
                                    <Alert className="border-rose-400/40 bg-rose-500/10 text-rose-100">
                                        <AlertDescription>{erro}</AlertDescription>
                                    </Alert>
                                ) : null}
                                <Button
                                    type="submit"
                                    disabled={loading || !dadosValidos}
                                    className="w-full bg-emerald-300 text-slate-950 hover:bg-emerald-200"
                                >
                                    {loading ? 'Entrando...' : 'Entrar no Quiz'}
                                </Button>
                                <Button asChild variant="outline" className="w-full border-white/20 bg-transparent text-white hover:bg-white/10">
                                    <Link href="/admin/login">Abrir painel admin</Link>
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3 text-2xl">
                                <Trophy className="size-6 text-amber-300" />
                                Ranking ao vivo
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm text-slate-200">
                            <div className="rounded-2xl bg-black/20 p-4">1. Jogador entra</div>
                            <div className="rounded-2xl bg-black/20 p-4">2. Responde perguntas</div>
                            <div className="rounded-2xl bg-black/20 p-4">3. Pontuacao sobe via WebSocket</div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </>
    );
}
