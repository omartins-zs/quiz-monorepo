import { Head, router } from '@inertiajs/react';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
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
    const [feedback, setFeedback] = useState('');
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
            return;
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
        setTempoTentativaSegundos(Math.max(0, Math.floor((Date.now() - tentativaIniciadaEm.current) / 1000)));

        const interval = window.setInterval(() => {
            setTempoTentativaSegundos(Math.max(0, Math.floor((Date.now() - tentativaIniciadaEm.current) / 1000)));
        }, 1000);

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
        const mensagemTentativas = tentativasRestantes > 0
            ? `Voce ainda pode jogar mais ${tentativasRestantes} vez(es) com este e-mail.`
            : 'Voce ja utilizou o limite maximo de 3 tentativas para este e-mail.';

        window.localStorage.setItem('quiz-attempt-active', 'false');
        window.localStorage.removeItem('quiz-attempt-started-at');
        setResumoFinal(`${acertosFinais}/${totalFinal} ${formatarTempo(tempoTotal)}`);
        setFinalizado(true);
        setAlternativaSelecionada(null);
        setPerguntas([]);
        setIndice(0);
        setFeedback('');
        setErro('');
        setAviso(mensagemTentativas);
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
            setPerguntas(response.data);
            setIndice(0);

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
        } catch {
            // Mesmo com falha na API, a interface volta para a tela inicial para evitar manter a tentativa aberta no navegador.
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

        if (!pergunta || !jogador?.id) {
            setErro('Nao encontramos seu cadastro. Entre novamente no quiz.');
            window.localStorage.removeItem('quiz-player');
            window.setTimeout(() => router.visit('/'), 1200);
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
                setIndice((value) => value + 1);
                setAlternativaSelecionada(null);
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
                window.setTimeout(() => router.visit('/'), 1200);
            }
        } finally {
            setEnviando(false);
        }
    }

    const pergunta = perguntas[indice];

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
            setFeedback('');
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

    const podeTentarNovamente = jogador?.pode_tentar_novamente ?? false;
    const tentativasUsadas = jogador?.tentativas ?? 0;

    return (
        <>
            <Head title="Perguntas" />
            <main className="min-h-screen bg-slate-950 px-4 py-10">
                <div className="mx-auto max-w-4xl">
                    {finalizado ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardHeader>
                                <CardTitle className="text-4xl font-black">Quiz finalizado</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-3xl font-black text-white">{resumoFinal || '0/0 00:00'}</p>
                                <p className="text-sm text-slate-400">
                                    Tentativa {tentativasUsadas} de 3 para o e-mail {jogador?.email ?? 'informado'}.
                                </p>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <Button
                                        onClick={tentarNovamente}
                                        disabled={!podeTentarNovamente}
                                        className="bg-emerald-300 text-slate-950 hover:bg-emerald-200 disabled:bg-slate-700 disabled:text-slate-300"
                                    >
                                        {podeTentarNovamente ? 'Tentar novamente' : 'Limite de tentativas atingido'}
                                    </Button>
                                    <Button
                                        onClick={irParaInicio}
                                        className="bg-white text-slate-950 hover:bg-slate-100"
                                    >
                                        Ir para o inicio
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ) : pergunta ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardHeader>
                                <CardTitle className="text-4xl font-black">{pergunta.pergunta}</CardTitle>
                                <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
                                    <p>Pergunta {indice + 1} de {perguntas.length}</p>
                                    <p>Tentativa {tentativasUsadas} de 3</p>
                                    <p className="rounded-full bg-white/10 px-3 py-1 text-white">
                                        Tempo total: {formatarTempo(tempoTentativaSegundos)}
                                    </p>
                                </div>
                            </CardHeader>
                            <CardContent className="grid gap-4">
                                {pergunta.alternativas.map((alternativa) => (
                                    <Button
                                        key={alternativa.id}
                                        disabled={enviando}
                                        onClick={() => responder(alternativa.id)}
                                        className={`h-auto justify-start rounded-2xl px-5 py-4 text-left ${
                                            alternativaSelecionada === alternativa.id
                                                ? 'bg-emerald-300 text-slate-950'
                                                : 'bg-white text-slate-950 hover:bg-slate-100'
                                        }`}
                                    >
                                        {alternativa.texto}
                                    </Button>
                                ))}
                            </CardContent>
                        </Card>
                    ) : (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardContent className="p-8">
                                {erro || 'Carregando perguntas...'}
                            </CardContent>
                        </Card>
                    )}

                    {feedback && !finalizado ? (
                        <Alert className="mt-4 border-emerald-400/30 bg-emerald-500/10 text-emerald-100">
                            <AlertDescription>{feedback}</AlertDescription>
                        </Alert>
                    ) : null}

                    {aviso ? (
                        <Alert className="mt-4 border-amber-400/30 bg-amber-500/10 text-amber-100">
                            <AlertDescription>{aviso}</AlertDescription>
                        </Alert>
                    ) : null}

                    {erro ? (
                        <Alert className="mt-4 border-rose-400/30 bg-rose-500/10 text-rose-100">
                            <AlertDescription>{erro}</AlertDescription>
                        </Alert>
                    ) : null}
                </div>
            </main>
        </>
    );
}
