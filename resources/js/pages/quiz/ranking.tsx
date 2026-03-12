import { Head, Link } from '@inertiajs/react';
import { Award, Medal, ShieldCheck, Star, Trophy } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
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

const topCardStyles = [
    {
        badge: 'bg-amber-300 text-slate-950',
        card: 'border-amber-300/40 bg-[linear-gradient(180deg,rgba(251,191,36,0.32),rgba(15,23,42,0.9))]',
        label: 'Campeao',
    },
    {
        badge: 'bg-slate-200 text-slate-950',
        card: 'border-slate-200/30 bg-[linear-gradient(180deg,rgba(226,232,240,0.24),rgba(15,23,42,0.9))]',
        label: 'Vice',
    },
    {
        badge: 'bg-orange-300 text-slate-950',
        card: 'border-orange-300/30 bg-[linear-gradient(180deg,rgba(253,186,116,0.24),rgba(15,23,42,0.9))]',
        label: '3º lugar',
    },
];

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
        echo.channel('quiz-ranking').listen('.RankingAtualizado', (event: { ranking: RankingItem[] }) => {
            setRanking(event.ranking);
        });

        return () => {
            echo.leave('quiz-ranking');
            echo.disconnect();
        };
    }, []);

    const leaders = useMemo(() => ranking.slice(0, 3), [ranking]);
    const premiados = useMemo(() => ranking.slice(0, 5), [ranking]);

    return (
        <>
            <Head title="Ranking" />
            <main className="min-h-screen bg-[radial-gradient(circle_at_top,#164e63_0%,#0f172a_42%,#020617_100%)] px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
                <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-7xl flex-col gap-4 sm:gap-6">
                    <Card className="border-cyan-300/15 bg-[linear-gradient(135deg,rgba(8,47,73,0.9),rgba(15,23,42,0.88))] text-white shadow-2xl shadow-cyan-950/40">
                        <CardHeader className="gap-4 p-5 text-center sm:p-6 lg:p-8">
                            <div className="mx-auto flex items-center gap-3 text-cyan-200">
                                <Trophy className="size-6 sm:size-7 lg:size-8" />
                                <span className="text-[10px] font-semibold uppercase tracking-[0.45em] sm:text-xs">
                                    Ranking ao vivo
                                </span>
                            </div>
                            <CardTitle className="text-[clamp(2rem,5vw,4.8rem)] font-black leading-none">
                                Acertos e tempo total
                            </CardTitle>
                            <div className="flex flex-wrap items-center justify-center gap-3">
                                <Badge className="border border-cyan-300/20 bg-white/10 px-4 py-2 text-[clamp(0.8rem,2vw,1rem)] text-cyan-100">
                                    <Award className="mr-2 size-4" />
                                    Top 5 premiados
                                </Badge>
                                <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                                    <Link href="/admin/login">
                                        <ShieldCheck className="mr-2 size-4" />
                                        Abrir painel admin
                                    </Link>
                                </Button>
                            </div>
                        </CardHeader>
                    </Card>

                    {carregando ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardContent className="p-8 text-center text-[clamp(1rem,2vw,1.4rem)] text-slate-300">
                                Carregando ranking...
                            </CardContent>
                        </Card>
                    ) : ranking.length === 0 ? (
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardContent className="space-y-3 p-8 text-center">
                                <div className="text-[clamp(1.6rem,4vw,3rem)] font-black">Nenhum jogador pontuou ainda</div>
                                <p className="text-[clamp(0.95rem,2vw,1.25rem)] text-slate-300">
                                    Assim que a primeira tentativa terminar, o ranking aparece aqui em tempo real.
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        <>
                            <section className="grid gap-4 md:grid-cols-3 lg:gap-5">
                                {leaders.map((jogador, index) => {
                                    const style = topCardStyles[index] ?? topCardStyles[2];

                                    return (
                                        <Card
                                            key={jogador.id}
                                            className={`overflow-hidden text-white shadow-xl transition-all duration-500 ${style.card}`}
                                        >
                                            <CardContent className="flex h-full flex-col items-center justify-center gap-4 p-5 text-center sm:p-6 lg:p-8">
                                                <Badge className={`px-4 py-2 text-sm font-bold ${style.badge}`}>
                                                    <Medal className="mr-2 size-4" />
                                                    {style.label}
                                                </Badge>
                                                <div className="text-[clamp(1.6rem,4vw,3rem)] font-black leading-tight">
                                                    {jogador.nome}
                                                </div>
                                                <div className="text-[clamp(2.1rem,5vw,4.2rem)] font-black text-white">
                                                    {jogador.acertos}/{jogador.total_perguntas}
                                                </div>
                                                <div className="rounded-full bg-black/20 px-4 py-2 text-[clamp(1rem,2.5vw,1.5rem)] font-semibold text-slate-100">
                                                    {formatarTempo(jogador.tempo_total_segundos)}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </section>

                            <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                                <CardHeader className="p-5 sm:p-6">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <CardTitle className="text-[clamp(1.4rem,3vw,2.4rem)] font-black">
                                            Premiados
                                        </CardTitle>
                                        <Badge className="bg-white/10 px-4 py-2 text-sm text-white">
                                            Apenas Top 5
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3 p-4 pt-0 sm:p-6 sm:pt-0">
                                    {premiados.map((jogador, index) => (
                                        <div
                                            key={jogador.id}
                                            className="grid grid-cols-[auto_1fr] items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/55 p-4 sm:grid-cols-[auto_1fr_auto] sm:gap-5 sm:p-5"
                                        >
                                            <div className="flex size-12 items-center justify-center rounded-full bg-white/10 text-lg font-black text-amber-200 sm:size-16 sm:text-2xl">
                                                {index + 1}
                                            </div>
                                            <div className="min-w-0">
                                                <div className="truncate text-[clamp(1rem,2.3vw,1.8rem)] font-bold text-white">
                                                    {jogador.nome}
                                                </div>
                                                <div className="mt-1 flex flex-wrap items-center gap-2 text-[clamp(0.9rem,2vw,1.2rem)] text-slate-300">
                                                    <span>{jogador.acertos}/{jogador.total_perguntas}</span>
                                                    <span className="text-cyan-200">•</span>
                                                    <span>{formatarTempo(jogador.tempo_total_segundos)}</span>
                                                </div>
                                            </div>
                                            <div className="col-span-2 flex items-center justify-end sm:col-span-1">
                                                <div className="rounded-2xl bg-cyan-400/10 px-4 py-3 text-right text-[clamp(1rem,2.3vw,1.8rem)] font-black text-cyan-100">
                                                    {jogador.acertos}/{jogador.total_perguntas}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            <div className="flex items-center justify-center gap-2 pb-2 text-center text-[clamp(0.9rem,1.8vw,1.1rem)] text-slate-400">
                                <Star className="size-4 text-amber-300" />
                                <span>Empate resolvido pelo menor tempo total.</span>
                            </div>
                        </>
                    )}
                </div>
            </main>
        </>
    );
}
