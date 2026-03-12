import { Head, router } from '@inertiajs/react';
import { Clock3, House, RefreshCcw, TimerReset } from 'lucide-react';
import { startTransition, useEffect, useEffectEvent, useRef, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';
import { getHttpErrorMessage } from '@/lib/http-error';

type Alternativa = {
    id: number;
    texto: string;
};

type Pergunta = {
    id: number;
    pergunta: string;
    alternativas: Alternativa[];
};

type JogadorLocal = {
    id: number;
    nome: string;
    email: string;
    telefone: string;
    pontuacao: number;
    acertos?: number;
    total_perguntas?: number;
    tentativas: number;
    tentativas_restantes: number;
    pode_tentar_novamente: boolean;
    status: string;
    tempo_total_segundos: number;
};

export default function QuizQuestion() {
    const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
    const [indice, setIndice] = useState(0);
    const [erro, setErro] = useState('');
    const [aviso, setAviso] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [finalizado, setFinalizado] = useState(false);
    const [resumoFinal, setResumoFinal] = useState('');
    const [jogador, setJogador] = useState<JogadorLocal | null>(null);
    const [alternativaSelecionada, setAlternativaSelecionada] = useState<number | null>(null);
    const [tempoTentativaSegundos, setTempoTentativaSegundos] = useState(0);
    const [totalPerguntas, setTotalPerguntas] = useState(0);
    const perguntaIniciadaEm = useRef<number>(Date.now());
    const tentativaIniciadaEm = useRef<number>(Date.now());
    const encerrandoTentativa = useRef(false);

    useEffect(() => {
        const jogadorSalvo = window.localStorage.getItem('quiz-player');
        const tentativaAtiva = window.localStorage.getItem('quiz-attempt-active');

        if (!jogadorSalvo || tentativaAtiva !== 'true') {
            router.visit('/');
            return;
        }

        try {
            const jogadorAtual = JSON.parse(jogadorSalvo) as JogadorLocal;

            if (jogadorAtual.status !== 'em_andamento') {
                window.localStorage.removeItem('quiz-attempt-active');
                router.visit('/');
                return;
            }

            setJogador(jogadorAtual);
            setTotalPerguntas(jogadorAtual.total_perguntas ?? 0);
            carregarPerguntas(jogadorAtual.id);
        } catch {
            window.localStorage.removeItem('quiz-player');
            window.localStorage.removeItem('quiz-attempt-active');
            router.visit('/');
        }
    }, []);

    useEffect(() => {
        if (!perguntas[indice] || finalizado) {
            return;
        }

        perguntaIniciadaEm.current = Date.now();
    }, [indice, perguntas, finalizado]);

    useEffect(() => {
        if (finalizado) {
            return;
        }

        const inicioSalvo = Number(window.localStorage.getItem('quiz-attempt-started-at'));
        tentativaIniciadaEm.current = Number.isFinite(inicioSalvo) && inicioSalvo > 0 ? inicioSalvo : Date.now();

        const atualizarTempo = () => {
            setTempoTentativaSegundos(Math.max(0, Math.floor((Date.now() - tentativaIniciadaEm.current) / 1000)));
        };

        atualizarTempo();

        const interval = window.setInterval(atualizarTempo, 1000);
        return () => window.clearInterval(interval);
    }, [finalizado]);

    function formatarTempo(totalSegundos: number) {
        const minutos = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
        const segundos = String(totalSegundos % 60).padStart(2, '0');
        return `${minutos}:${segundos}`;
    }

    function finalizarQuiz(jogadorAtual?: JogadorLocal | null) {
        const dadosJogador = jogadorAtual ?? jogador;
        const acertosFinais = dadosJogador?.acertos ?? dadosJogador?.pontuacao ?? 0;
        const totalFinal = dadosJogador?.total_perguntas ?? totalPerguntas;
        const tentativasRestantes = dadosJogador?.tentativas_restantes ?? 0;
        const tempoTotal = dadosJogador?.tempo_total_segundos ?? 0;

        window.localStorage.setItem('quiz-attempt-active', 'false');
        window.localStorage.removeItem('quiz-attempt-started-at');

        setResumoFinal(`${acertosFinais}/${totalFinal} ${formatarTempo(tempoTotal)}`);
        setFinalizado(true);
        setAlternativaSelecionada(null);
        setPerguntas([]);
        setIndice(0);
        setErro('');
        setAviso(
            tentativasRestantes > 0
                ? `Voce ainda pode jogar mais ${tentativasRestantes} vez(es) com este e-mail.`
                : 'Voce ja utilizou o limite maximo de 3 tentativas para este e-mail.',
        );
    }

    async function carregarPerguntas(jogadorId = jogador?.id) {
        if (!jogadorId) {
            return;
        }

        try {
            setErro('');
            setAviso('');
            const response = await api.get('/perguntas', {
                params: { jogador_id: jogadorId },
            });

            startTransition(() => {
                setPerguntas(response.data);
                setIndice(0);
            });

            if (!Array.isArray(response.data) || response.data.length === 0) {
                finalizarQuiz();
            }
        } catch {
            setErro('Nao foi possivel carregar as perguntas agora.');
        }
    }

    const encerrarTentativa = useEffectEvent(async () => {
        if (!jogador?.id || encerrandoTentativa.current) {
            return;
        }

        encerrandoTentativa.current = true;

        try {
            await api.post('/desistir', { jogador_id: jogador.id });
        } finally {
            window.localStorage.removeItem('quiz-player');
            window.localStorage.setItem('quiz-attempt-active', 'false');
            window.localStorage.removeItem('quiz-attempt-started-at');
            encerrandoTentativa.current = false;
        }
    });

    useEffect(() => {
        if (finalizado) {
            return;
        }

        window.history.pushState(null, '', window.location.href);

        const onPopState = async () => {
            if (encerrandoTentativa.current) {
                return;
            }

            const confirmar = window.confirm(
                'Se voce sair agora, sua tentativa sera encerrada. Deseja realmente desistir do quiz?',
            );

            if (!confirmar) {
                window.history.pushState(null, '', window.location.href);
                return;
            }

            await encerrarTentativa();
            router.visit('/');
        };

        window.addEventListener('popstate', onPopState);
        return () => window.removeEventListener('popstate', onPopState);
    }, [finalizado, encerrarTentativa]);

    async function responder(alternativaId: number) {
        const pergunta = perguntas[indice];

        if (!pergunta || !jogador?.id || enviando) {
            return;
        }

        try {
            setErro('');
            setAviso('');
            setEnviando(true);
            setAlternativaSelecionada(alternativaId);

            const response = await api.post('/responder', {
                jogador_id: jogador.id,
                pergunta_id: pergunta.id,
                alternativa_id: alternativaId,
                tempo_resposta_segundos: Math.max(1, Math.floor((Date.now() - perguntaIniciadaEm.current) / 1000)),
                tempo_tentativa_segundos: Math.max(1, Math.floor((Date.now() - tentativaIniciadaEm.current) / 1000)),
            });

            if (response.data.jogador) {
                setJogador(response.data.jogador);
                setTotalPerguntas(response.data.jogador.total_perguntas ?? totalPerguntas);
                window.localStorage.setItem('quiz-player', JSON.stringify(response.data.jogador));
            }

            if (!response.data.finalizado && indice + 1 < perguntas.length) {
                startTransition(() => {
                    setIndice((value) => value + 1);
                    setAlternativaSelecionada(null);
                });
            } else {
                finalizarQuiz(response.data.jogador ?? jogador);
            }
        } catch (error: any) {
            const mensagem = getHttpErrorMessage(error, 'Nao foi possivel responder agora.');
            setErro(mensagem);

            if (mensagem.includes('ja respondeu esta pergunta')) {
                await carregarPerguntas(jogador.id);
                return;
            }

            if (mensagem.includes('Entre novamente no quiz') || mensagem.includes('nao esta mais ativa')) {
                window.localStorage.removeItem('quiz-player');
                window.localStorage.setItem('quiz-attempt-active', 'false');
                window.setTimeout(() => router.visit('/'), 700);
            }
        } finally {
            setEnviando(false);
        }
    }

    async function tentarNovamente() {
        const dados = JSON.parse(window.localStorage.getItem('quiz-player-form') || '{}');

        if (!dados.email || !dados.nome || !dados.telefone) {
            router.visit('/');
            return;
        }

        try {
            const response = await api.post('/jogadores', dados);
            window.localStorage.setItem('quiz-player', JSON.stringify(response.data));
            window.localStorage.setItem('quiz-attempt-active', 'true');
            window.localStorage.setItem('quiz-attempt-started-at', String(Date.now()));
            tentativaIniciadaEm.current = Date.now();

            setJogador(response.data);
            setTotalPerguntas(response.data.total_perguntas ?? totalPerguntas);
            setIndice(0);
            setErro('');
            setAviso('');
            setResumoFinal('');
            setFinalizado(false);
            setAlternativaSelecionada(null);

            await carregarPerguntas(response.data.id);
        } catch (error: any) {
            setErro(getHttpErrorMessage(error, 'Nao foi possivel iniciar uma nova tentativa.'));
        }
    }

    function irParaInicio() {
        window.localStorage.removeItem('quiz-player');
        window.localStorage.setItem('quiz-attempt-active', 'false');
        window.localStorage.removeItem('quiz-attempt-started-at');
        router.visit('/');
    }

    const pergunta = perguntas[indice];
    const podeTentarNovamente = jogador?.pode_tentar_novamente ?? false;
    const tentativasUsadas = jogador?.tentativas ?? 0;
    const progresso = totalPerguntas > 0 ? ((indice + (finalizado ? totalPerguntas : 1)) / totalPerguntas) * 100 : 0;

    return (
        <>
            <Head title="Perguntas" />
            <main className="min-h-screen bg-[radial-gradient(circle_at_top,#12314d_0%,#07111e_48%,#030712_100%)] px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col justify-center">
                    {finalizado ? (
                        <Card className="border-white/10 bg-white/8 text-white shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
                            <CardHeader className="space-y-3 p-6 text-center sm:p-8">
                                <CardTitle className="text-[clamp(2rem,5vw,4rem)] font-black">
                                    Quiz finalizado
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-5 p-6 pt-0 text-center sm:p-8 sm:pt-0">
                                <p className="text-[clamp(2rem,6vw,5rem)] font-black text-white">
                                    {resumoFinal || '0/0 00:00'}
                                </p>
                                <p className="text-[clamp(0.95rem,2vw,1.15rem)] text-slate-300">
                                    Tentativa {tentativasUsadas} de 3 para o e-mail {jogador?.email ?? 'informado'}.
                                </p>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <Button
                                        onClick={tentarNovamente}
                                        disabled={!podeTentarNovamente}
                                        className="h-13 bg-emerald-300 text-base font-bold text-slate-950 hover:bg-emerald-200 disabled:bg-slate-700 disabled:text-slate-300"
                                    >
                                        <RefreshCcw className="mr-2 size-4" />
                                        {podeTentarNovamente ? 'Tentar novamente' : 'Limite de tentativas atingido'}
                                    </Button>
                                    <Button
                                        onClick={irParaInicio}
                                        className="h-13 bg-white text-base font-bold text-slate-950 hover:bg-slate-100"
                                    >
                                        <House className="mr-2 size-4" />
                                        Ir para o inicio
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ) : pergunta ? (
                        <div className="space-y-4 sm:space-y-5">
                            <div className="grid gap-3 sm:grid-cols-3">
                                <Card className="border-white/10 bg-white/6 text-white backdrop-blur">
                                    <CardContent className="space-y-1 p-4 sm:p-5">
                                        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Pergunta</div>
                                        <div className="text-2xl font-black text-white">
                                            {indice + 1}
                                            <span className="mx-1 text-slate-500">/</span>
                                            {totalPerguntas || perguntas.length}
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card className="border-white/10 bg-white/6 text-white backdrop-blur">
                                    <CardContent className="space-y-1 p-4 sm:p-5">
                                        <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Tentativa</div>
                                        <div className="text-2xl font-black text-white">{tentativasUsadas}/3</div>
                                    </CardContent>
                                </Card>
                                <Card className="border-white/10 bg-white/6 text-white backdrop-blur">
                                    <CardContent className="space-y-1 p-4 sm:p-5">
                                        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                                            <Clock3 className="size-3.5" />
                                            <span>Tempo</span>
                                        </div>
                                        <div className="text-2xl font-black text-cyan-100">
                                            {formatarTempo(tempoTentativaSegundos)}
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                                <div
                                    className="h-full rounded-full bg-[linear-gradient(90deg,#22d3ee,#34d399)] transition-all duration-300"
                                    style={{ width: `${Math.min(100, progresso)}%` }}
                                />
                            </div>

                            <Card className="border-white/10 bg-white/8 text-white shadow-2xl shadow-cyan-950/25 backdrop-blur-xl">
                                <CardHeader className="space-y-4 p-5 sm:p-6 lg:p-8">
                                    <CardTitle className="text-[clamp(1.7rem,4vw,3.6rem)] font-black leading-tight">
                                        {pergunta.pergunta}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="grid gap-3 p-5 pt-0 sm:gap-4 sm:p-6 sm:pt-0 lg:grid-cols-2 lg:p-8 lg:pt-0">
                                    {pergunta.alternativas.map((alternativa, alternativaIndex) => (
                                        <Button
                                            key={alternativa.id}
                                            disabled={enviando}
                                            onClick={() => responder(alternativa.id)}
                                            className={`h-auto min-h-24 justify-start rounded-3xl border px-5 py-5 text-left text-[clamp(1rem,2vw,1.45rem)] font-semibold transition-all duration-150 ${
                                                alternativaSelecionada === alternativa.id
                                                    ? 'border-cyan-200 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20'
                                                    : 'border-white/10 bg-slate-50 text-slate-950 hover:-translate-y-0.5 hover:bg-white'
                                            }`}
                                        >
                                            <span className="mr-4 flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-950/10 text-base font-black text-slate-700">
                                                {String.fromCharCode(65 + alternativaIndex)}
                                            </span>
                                            <span>{alternativa.texto}</span>
                                        </Button>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    ) : (
                        <Card className="border-white/10 bg-white/8 text-white backdrop-blur-xl">
                            <CardContent className="p-8 text-center text-[clamp(1rem,2vw,1.3rem)]">
                                {erro || 'Carregando perguntas...'}
                            </CardContent>
                        </Card>
                    )}

                    {aviso ? (
                        <Alert className="mt-4 border-amber-400/30 bg-amber-500/10 text-amber-100">
                            <AlertDescription>{aviso}</AlertDescription>
                        </Alert>
                    ) : null}

                    {erro && !finalizado ? (
                        <Alert className="mt-4 border-rose-400/30 bg-rose-500/10 text-rose-100">
                            <AlertDescription>{erro}</AlertDescription>
                        </Alert>
                    ) : null}

                    {!finalizado ? (
                        <div className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-slate-400">
                            <TimerReset className="size-4" />
                            <span>Toque uma alternativa para avancar imediatamente.</span>
                        </div>
                    ) : null}
                </div>
            </main>
        </>
    );
}
