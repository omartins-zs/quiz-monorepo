import { Head, Link, useForm } from '@inertiajs/react';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Props = {
    errors?: {
        email?: string;
        password?: string;
    };
    credenciaisTeste: {
        email: string;
        password: string;
    };
};

export default function AdminLogin({ errors, credenciaisTeste }: Props) {
    const form = useForm({
        email: '',
        password: '',
    });

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/login');
    }

    return (
        <>
            <Head title="Login Admin" />
            <main className="min-h-screen bg-[radial-gradient(circle_at_top,#13314f_0%,#07101d_55%,#04070c_100%)] px-4 py-10">
                <div className="mx-auto max-w-xl">
                    <Card className="border-white/10 bg-white/5 text-white backdrop-blur">
                        <CardHeader>
                            <div className="flex items-center gap-3 text-emerald-300">
                                <ShieldCheck className="size-5" />
                                <span className="text-xs uppercase tracking-[0.4em]">Area Administrativa</span>
                            </div>
                            <CardTitle className="text-4xl font-black">Entrar no painel de perguntas</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-5">
                                <div className="space-y-2">
                                    <Label htmlFor="email">E-mail</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={form.data.email}
                                        onChange={(event) => form.setData('email', event.target.value)}
                                        placeholder="email@gmail.com"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password">Senha</Label>
                                    <div className="relative">
                                        <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                                        <Input
                                            id="password"
                                            type="password"
                                            value={form.data.password}
                                            onChange={(event) => form.setData('password', event.target.value)}
                                            placeholder="Digite a senha do admin"
                                            className="pl-10"
                                        />
                                    </div>
                                </div>


                                <p className="mt-5 rounded-xl border border-white/10 bg-black/20 p-3 text-xs text-slate-300">
                                    Usuario inicial: <strong>{credenciaisTeste.email}</strong> | Senha: <strong>{credenciaisTeste.password}</strong>
                                </p>

                                {errors?.email || errors?.password ? (
                                    <Alert className="border-rose-400/40 bg-rose-500/10 text-rose-100">
                                        <AlertDescription>{errors.email ?? errors.password}</AlertDescription>
                                    </Alert>
                                ) : null}

                                <div className="flex flex-wrap gap-3">
                                    <Button type="submit" disabled={form.processing} className="bg-emerald-300 text-slate-950 hover:bg-emerald-200">
                                        {form.processing ? 'Entrando...' : 'Entrar no admin'}
                                    </Button>
                                    <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                                        <Link href="/">Voltar ao quiz</Link>
                                    </Button>
                                </div>
                            </form>

                        </CardContent>
                    </Card>
                </div>
            </main>
        </>
    );
}
