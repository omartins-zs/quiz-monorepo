import { Head, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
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

export default function QuizQuestion() {
    const [perguntas, setPerguntas] = useState<Pergunta[]>([]);
    const [indice, setIndice] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [erro, setErro] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        const jogador = window.localStorage.getItem('quiz-player');

        if (!jogador) {
            router.visit('/');
            return;
        }

        api.get('/perguntas').then((response) => {
            setPerguntas(response.data);

            if (!Array.isArray(response.data) || response.data.length === 0) {
                setErro('Nenhuma pergunta foi cadastrada ainda.');
            }
        });
    }, []);

    async function responder(alternativaId: number) {
        const pergunta = perguntas[indice];
        const jogador = JSON.parse(window.localStorage.getItem('quiz-player') || '{}');

        if (!pergunta || !jogador.id) {
            setErro('Nao encontramos seu cadastro. Entre novamente no quiz.');
            window.localStorage.removeItem('quiz-player');
            window.setTimeout(() => router.visit('/'), 1200);
            return;
        }

        try {
            setErro('');
            setEnviando(true);
            const response = await api.post('/responder', {
                jogador_id: jogador.id,
                pergunta_id: pergunta.id,
                alternativa_id: alternativaId,
            });

            setFeedback(response.data.mensagem ?? 'Resposta registrada.');

            window.setTimeout(() => {
                if (indice + 1 < perguntas.length) {
                    setIndice((value) => value + 1);
                    setFeedback('');
                } else {
                    router.visit('/ranking');
                }
            }, 900);
        } catch (error: any) {
            const mensagem = getHttpErrorMessage(error, 'Nao foi possivel responder agora.');

            setErro(mensagem);

            if (mensagem.includes('Entre novamente no quiz')) {
                window.localStorage.removeItem('quiz-player');
                window.setTimeout(() => router.visit('/'), 1200);
            }
        } finally {
            setEnviando(false);
        }
    }

    const pergunta = perguntas[indice];

    return (
        <>
            <Head title="Perguntas" />
            <main className="min-h-screen bg-slate-950 px-4 py-10">
                <div className="mx-auto max-w-4xl">
                    {pergunta ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardHeader>
                                <CardTitle className="text-4xl font-black">{pergunta.pergunta}</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-4">
                                {pergunta.alternativas.map((alternativa) => (
                                    <Button
                                        key={alternativa.id}
                                        disabled={enviando}
                                        onClick={() => responder(alternativa.id)}
                                        className="h-auto justify-start rounded-2xl bg-white px-5 py-4 text-left text-slate-950 hover:bg-slate-100"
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

                    {feedback ? (
                        <Alert className="mt-4 border-emerald-400/30 bg-emerald-500/10 text-emerald-100">
                            <AlertDescription>{feedback}</AlertDescription>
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
