import { Head } from '@inertiajs/react';
import { Medal, Trophy } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api';
import { createEcho } from '@/lib/echo';

type RankingItem = {
    id: number;
    nome: string;
    pontos: number;
    acertos: number;
    total_perguntas: number;
    tempo_total_segundos: number;
};

export default function QuizRanking() {
    const [ranking, setRanking] = useState<RankingItem[]>([]);
    const [carregando, setCarregando] = useState(true);

    async function carregarRanking() {
        const response = await api.get('/ranking');
        setRanking(response.data);
    }

    function formatarTempo(totalSegundos: number) {
        const minutos = String(Math.floor(totalSegundos / 60)).padStart(2, '0');
        const segundos = String(totalSegundos % 60).padStart(2, '0');

        return `${minutos}:${segundos}`;
    }

    useEffect(() => {
        carregarRanking().finally(() => setCarregando(false));

        const echo = createEcho();
        echo.channel('quiz-ranking').listen('RankingAtualizado', (event: { ranking: RankingItem[] }) => {
            setRanking(event.ranking);
        });

        const interval = window.setInterval(() => {
            carregarRanking().catch(() => {
                // Mantem o ranking atual quando o fallback de polling falha temporariamente.
            });
        }, 5000);

        const onFocus = () => {
            carregarRanking().catch(() => {
                // Nao interrompe a tela do ranking quando o backend estiver indisponivel.
            });
        };

        window.addEventListener('focus', onFocus);

        return () => {
            window.clearInterval(interval);
            window.removeEventListener('focus', onFocus);
            echo.leave('quiz-ranking');
            echo.disconnect();
        };
    }, []);

    const leaders = useMemo(() => ranking.slice(0, 3), [ranking]);

    return (
        <>
            <Head title="Ranking" />
            <main className="min-h-screen bg-[radial-gradient(circle_at_top,#12314d_0%,#07111e_52%,#04070c_100%)] px-4 py-10">
                <div className="mx-auto max-w-5xl space-y-8">
                    <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                        <CardHeader className="text-center">
                            <div className="mx-auto flex items-center gap-3 text-amber-300">
                                <Trophy className="size-6" />
                                <span className="text-xs uppercase tracking-[0.4em]">Ranking ao vivo</span>
                            </div>
                            <CardTitle className="text-5xl font-black">Acertos e tempo total</CardTitle>
                        </CardHeader>
                    </Card>

                    <div className="grid gap-4 md:grid-cols-3">
                        {leaders.map((jogador, index) => (
                            <Card key={jogador.id} className="border-white/10 bg-white/5 text-white backdrop-blur">
                                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                                    <Badge className="bg-amber-300 text-slate-950">
                                        <Medal className="mr-2 size-4" />
                                        Top {index + 1}
                                    </Badge>
                                    <div className="text-2xl font-bold">{jogador.nome}</div>
                                    <div className="text-slate-300">{jogador.acertos}/{jogador.total_perguntas}</div>
                                    <div className="text-sm text-slate-400">Tempo total: {formatarTempo(jogador.tempo_total_segundos)}</div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {carregando ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardContent className="p-8 text-center text-slate-300">
                                Carregando ranking...
                            </CardContent>
                        </Card>
                    ) : ranking.length === 0 ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardContent className="space-y-3 p-8 text-center">
                                <div className="text-2xl font-bold">Nenhum jogador pontuou ainda</div>
                                <p className="text-slate-300">
                                    Entre no quiz, responda uma pergunta e volte aqui para ver o ranking ao vivo.
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {ranking.map((jogador, index) => (
                                <Card key={jogador.id} className="border-white/10 bg-white/5 text-white backdrop-blur transition-all duration-500">
                                    <CardContent className="flex items-center justify-between p-5">
                                        <div className="flex items-center gap-4">
                                            <span className="text-xl font-bold text-amber-200">{index + 1}</span>
                                            <div>
                                                <span className="text-lg">{jogador.nome}</span>
                                                <p className="text-sm text-slate-400">
                                                    Tempo total: {formatarTempo(jogador.tempo_total_segundos)}
                                                </p>
                                            </div>
                                        </div>
                                        <strong className="text-amber-100">
                                            {jogador.acertos}/{jogador.total_perguntas} {formatarTempo(jogador.tempo_total_segundos)}
                                        </strong>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
