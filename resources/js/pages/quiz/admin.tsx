import { Head, Link, router } from '@inertiajs/react';
import { Pencil, PlusCircle, ShieldCheck, Trash2 } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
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

const criarAlternativasIniciais = (): Alternativa[] => [
    { texto: '', correta: true },
    { texto: '', correta: false },
    { texto: '', correta: false },
    { texto: '', correta: false },
];

export default function QuizAdmin({ perguntas: perguntasIniciais }: Props) {
    const [perguntas, setPerguntas] = useState<PerguntaItem[]>(perguntasIniciais);
    const [pergunta, setPergunta] = useState('');
    const [alternativas, setAlternativas] = useState<Alternativa[]>(criarAlternativasIniciais);
    const [alternativaCorreta, setAlternativaCorreta] = useState(0);
    const [perguntaEmEdicaoId, setPerguntaEmEdicaoId] = useState<number | null>(null);
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [salvando, setSalvando] = useState(false);
    const [excluindoId, setExcluindoId] = useState<number | null>(null);

    const formularioValido = useMemo(() => {
        return pergunta.trim().length >= 5 && alternativas.every((item) => item.texto.trim().length >= 1);
    }, [alternativas, pergunta]);

    function limparFormulario() {
        setPergunta('');
        setAlternativas(criarAlternativasIniciais());
        setAlternativaCorreta(0);
        setPerguntaEmEdicaoId(null);
    }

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

    function iniciarEdicao(item: PerguntaItem) {
        setPergunta(item.pergunta);
        setAlternativas(item.alternativas.map((alternativa) => ({ ...alternativa })));
        setAlternativaCorreta(item.alternativas.findIndex((alternativa) => alternativa.correta));
        setPerguntaEmEdicaoId(item.id);
        setErro('');
        setSucesso('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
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
            const payload = {
                pergunta,
                alternativas: alternativas.map((item) => ({ texto: item.texto })),
                alternativa_correta: alternativaCorreta,
            };

            if (perguntaEmEdicaoId) {
                const response = await api.put(`/admin/perguntas/${perguntaEmEdicaoId}`, payload);

                setPerguntas((estadoAtual) =>
                    estadoAtual.map((item) => (item.id === perguntaEmEdicaoId ? response.data.pergunta : item)),
                );
                setSucesso(response.data.mensagem ?? 'Pergunta atualizada com sucesso.');
            } else {
                const response = await api.post('/admin/perguntas', payload);

                setPerguntas((estadoAtual) => [response.data.pergunta, ...estadoAtual]);
                setSucesso(response.data.mensagem ?? 'Pergunta cadastrada com sucesso.');
            }

            limparFormulario();
        } catch (error: any) {
            setErro(
                getHttpErrorMessage(
                    error,
                    perguntaEmEdicaoId ? 'Nao foi possivel atualizar a pergunta agora.' : 'Nao foi possivel cadastrar a pergunta agora.',
                ),
            );
        } finally {
            setSalvando(false);
        }
    }

    async function excluirPergunta(id: number) {
        const confirmado = window.confirm('Deseja realmente excluir esta pergunta? Essa acao nao pode ser desfeita.');

        if (!confirmado) {
            return;
        }

        setErro('');
        setSucesso('');
        setExcluindoId(id);

        try {
            const response = await api.delete(`/admin/perguntas/${id}`);
            setPerguntas((estadoAtual) => estadoAtual.filter((item) => item.id !== id));

            if (perguntaEmEdicaoId === id) {
                limparFormulario();
            }

            setSucesso(response.data.mensagem ?? 'Pergunta excluida com sucesso.');
        } catch (error: any) {
            setErro(getHttpErrorMessage(error, 'Nao foi possivel excluir a pergunta agora.'));
        } finally {
            setExcluindoId(null);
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
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <CardTitle className="text-4xl font-black">
                                        {perguntaEmEdicaoId ? 'Editar pergunta do quiz' : 'Cadastrar perguntas do quiz'}
                                    </CardTitle>
                                    <Badge className="bg-emerald-300 text-slate-950">
                                        {perguntas.length} pergunta(s)
                                    </Badge>
                                </div>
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
                                            {salvando
                                                ? perguntaEmEdicaoId ? 'Atualizando...' : 'Salvando...'
                                                : perguntaEmEdicaoId ? 'Atualizar pergunta' : 'Salvar pergunta'}
                                        </Button>
                                        {perguntaEmEdicaoId ? (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={limparFormulario}
                                                className="border-white/20 bg-transparent text-white hover:bg-white/10"
                                            >
                                                Cancelar edicao
                                            </Button>
                                        ) : null}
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
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <CardTitle className="text-3xl font-black">Perguntas cadastradas</CardTitle>
                                <Badge variant="secondary" className="bg-white/10 text-white">
                                    Total: {perguntas.length}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {perguntas.length === 0 ? (
                                <div className="rounded-2xl border border-dashed border-white/10 bg-black/20 p-6 text-slate-300">
                                    Nenhuma pergunta cadastrada ainda.
                                </div>
                            ) : (
                                perguntas.map((item) => (
                                    <div key={item.id} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <p className="text-lg font-semibold text-white">{item.pergunta}</p>
                                            <div className="flex flex-wrap gap-2">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => iniciarEdicao(item)}
                                                    className="border-white/20 bg-transparent text-white hover:bg-white/10"
                                                >
                                                    <Pencil className="mr-2 size-4" />
                                                    Editar
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => excluirPergunta(item.id)}
                                                    disabled={excluindoId === item.id}
                                                    className="border-rose-400/30 bg-transparent text-rose-100 hover:bg-rose-500/10"
                                                >
                                                    <Trash2 className="mr-2 size-4" />
                                                    {excluindoId === item.id ? 'Excluindo...' : 'Excluir'}
                                                </Button>
                                            </div>
                                        </div>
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
                                                    {alternativa.correta ? '  -  Correta' : ''}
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
