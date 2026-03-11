import { Head, Link, router } from '@inertiajs/react';
import { PlusCircle, ShieldCheck } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { api } from '@/lib/api';
import { getHttpErrorMessage } from '@/lib/http-error';

type Alternativa = {
    id?: number;
    texto: string;
    correta: boolean;
};

type PerguntaItem = {
    id: number;
    pergunta: string;
    alternativas: Alternativa[];
};

type Props = {
    perguntas: PerguntaItem[];
};

const alternativasIniciais = [
    { texto: '', correta: true },
    { texto: '', correta: false },
    { texto: '', correta: false },
    { texto: '', correta: false },
];

export default function QuizAdmin({ perguntas: perguntasIniciais }: Props) {
    const [perguntas, setPerguntas] = useState<PerguntaItem[]>(perguntasIniciais);
    const [pergunta, setPergunta] = useState('');
    const [alternativas, setAlternativas] = useState(alternativasIniciais);
    const [alternativaCorreta, setAlternativaCorreta] = useState(0);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [salvando, setSalvando] = useState(false);

    const formularioValido = useMemo(() => {
        return pergunta.trim().length >= 5 && alternativas.every((item) => item.texto.trim().length >= 1);
    }, [alternativas, pergunta]);

    function atualizarAlternativa(indice: number, texto: string) {
        setAlternativas((estadoAtual) =>
            estadoAtual.map((item, itemIndice) => (itemIndice === indice ? { ...item, texto } : item)),
        );
    }

    function marcarCorreta(indice: number) {
        setAlternativaCorreta(indice);
        setAlternativas((estadoAtual) =>
            estadoAtual.map((item, itemIndice) => ({ ...item, correta: itemIndice === indice })),
        );
    }

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();
        setErro('');
        setSucesso('');

        if (!formularioValido) {
            setErro('Preencha a pergunta e as 4 alternativas antes de salvar.');
            return;
        }

        setSalvando(true);

        try {
            const response = await api.post('/admin/perguntas', {
                pergunta,
                alternativas: alternativas.map((item) => ({ texto: item.texto })),
                alternativa_correta: alternativaCorreta,
            });

            setPerguntas((estadoAtual) => [response.data.pergunta, ...estadoAtual]);
            setPergunta('');
            setAlternativas(alternativasIniciais);
            setAlternativaCorreta(0);
            setSucesso(response.data.mensagem ?? 'Pergunta cadastrada com sucesso.');
        } catch (error: any) {
            setErro(getHttpErrorMessage(error, 'Nao foi possivel cadastrar a pergunta agora.'));
        } finally {
            setSalvando(false);
        }
    }

    return (
        <>
            <Head title="Admin de Perguntas" />
            <main className="min-h-screen bg-[linear-gradient(180deg,#07111e_0%,#0b1626_50%,#04070c_100%)] px-4 py-10">
                <div className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                    <div className="space-y-6">
                        <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                            <CardHeader>
                                <div className="flex items-center gap-3 text-emerald-300">
                                    <ShieldCheck className="size-5" />
                                    <span className="text-xs uppercase tracking-[0.4em]">Painel Admin</span>
                                </div>
                                <CardTitle className="text-4xl font-black">Cadastrar perguntas do quiz</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="space-y-2">
                                        <Label htmlFor="pergunta">Pergunta</Label>
                                        <textarea
                                            id="pergunta"
                                            value={pergunta}
                                            onChange={(event) => setPergunta(event.target.value)}
                                            placeholder="Digite a pergunta que vai aparecer para os jogadores"
                                            className="min-h-32 w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-emerald-300"
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2 text-sm text-slate-300">
                                            <PlusCircle className="size-4" />
                                            <span>Cadastre 4 alternativas e marque apenas uma como correta</span>
                                        </div>

                                        {alternativas.map((alternativa, indice) => (
                                            <div key={indice} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                                                <div className="flex items-start gap-4">
                                                    <Checkbox
                                                        checked={alternativaCorreta === indice}
                                                        onCheckedChange={() => marcarCorreta(indice)}
                                                        className="mt-1 border-white/30 data-[state=checked]:border-emerald-300 data-[state=checked]:bg-emerald-300"
                                                    />
                                                    <div className="flex-1 space-y-2">
                                                        <Label htmlFor={`alternativa-${indice}`}>Alternativa {indice + 1}</Label>
                                                        <Input
                                                            id={`alternativa-${indice}`}
                                                            value={alternativa.texto}
                                                            onChange={(event) => atualizarAlternativa(indice, event.target.value)}
                                                            placeholder={`Digite o texto da alternativa ${indice + 1}`}
                                                        />
                                                        <p className="text-xs text-slate-400">
                                                            {alternativaCorreta === indice
                                                                ? 'Esta alternativa sera tratada como resposta correta.'
                                                                : 'Marque o checkbox se esta for a resposta correta.'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {sucesso ? (
                                        <Alert className="border-emerald-400/40 bg-emerald-500/10 text-emerald-100">
                                            <AlertDescription>{sucesso}</AlertDescription>
                                        </Alert>
                                    ) : null}

                                    {erro ? (
                                        <Alert className="border-rose-400/40 bg-rose-500/10 text-rose-100">
                                            <AlertDescription>{erro}</AlertDescription>
                                        </Alert>
                                    ) : null}

                                    <div className="flex flex-wrap gap-3">
                                        <Button
                                            type="submit"
                                            disabled={salvando || !formularioValido}
                                            className="bg-emerald-300 text-slate-950 hover:bg-emerald-200"
                                        >
                                            {salvando ? 'Salvando...' : 'Salvar pergunta'}
                                        </Button>
                                        <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                                            <Link href="/">Voltar para o quiz</Link>
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => router.post('/admin/logout')}
                                            className="border-white/20 bg-transparent text-white hover:bg-white/10"
                                        >
                                            Sair do admin
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                        <CardHeader>
                            <CardTitle className="text-3xl font-black">Perguntas cadastradas</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {perguntas.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 p-6 text-slate-300">
                                    Nenhuma pergunta cadastrada ainda.
                                </div>
                            ) : (
                                perguntas.map((item) => (
                                    <div key={item.id} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                                        <p className="text-lg font-semibold text-white">{item.pergunta}</p>
                                        <div className="mt-4 grid gap-3">
                                            {item.alternativas.map((alternativa, indice) => (
                                                <div
                                                    key={alternativa.id ?? `${item.id}-${indice}`}
                                                    className={`rounded-xl px-4 py-3 text-sm ${
                                                        alternativa.correta
                                                            ? 'border border-emerald-400/40 bg-emerald-500/10 text-emerald-100'
                                                            : 'border border-white/10 bg-slate-950/70 text-slate-300'
                                                    }`}
                                                >
                                                    {indice + 1}. {alternativa.texto}
                                                    {alternativa.correta ? '  •  Correta' : ''}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>
        </>
    );
}
