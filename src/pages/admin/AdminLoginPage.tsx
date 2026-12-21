import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, LockKeyhole, PenLine, ShieldCheck, Sparkles } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { useAuth } from '@/context/AuthContext';
import { isFirebaseConfigured } from '@/firebase/firebase';
import { getReadableFirebaseError } from '@/services/firebaseErrors';

export function AdminLoginPage() {
  const { user, isAdmin, loading, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from || '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!loading && user && isAdmin) return <Navigate to={redirectTo} replace />;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (!email.trim() || !password) return setError('Please enter both your email and password.');
    setSubmitting(true);
    try { await login(email, password); navigate(redirectTo, { replace: true }); }
    catch (err) { setError(getReadableFirebaseError(err, 'Unable to sign in.')); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#0b1220] px-4 py-8 text-white sm:px-6 lg:px-10">
      <SeoHead title="Admin Login" noIndex />
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-[30rem] w-[30rem] rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="relative m-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/30 backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 p-10 lg:flex">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px)] [background-size:36px_36px]" />
          <div className="relative"><div className="flex items-center gap-3 text-sm font-bold tracking-wide"><span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/20 text-lg">NB</span><span>NISCHAL BIST</span></div><div className="mt-32 max-w-sm"><p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-white/75"><Sparkles className="h-4 w-4" /> Content workspace</p><h2 className="text-4xl font-bold leading-tight tracking-tight">Build a portfolio people remember.</h2><p className="mt-5 text-sm leading-7 text-white/80">Publish stories, update projects, and keep your digital presence sharp from one focused workspace.</p></div></div>
          <div className="relative grid grid-cols-2 gap-3 text-xs text-white/85"><div className="rounded-2xl border border-white/20 bg-white/10 p-4"><PenLine className="mb-6 h-5 w-5" /><span>Write with purpose</span></div><div className="rounded-2xl border border-white/20 bg-white/10 p-4"><ShieldCheck className="mb-6 h-5 w-5" /><span>Private by design</span></div></div>
        </div>
        <div className="w-full p-6 sm:p-10 lg:p-14">
          <Link to="/" className="mb-12 inline-flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-white"><ArrowLeft className="h-3.5 w-3.5" /> Back to Portfolio</Link>
          <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-300/20"><LockKeyhole className="h-5 w-5" /></span><div><p className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300">Admin workspace</p><h1 className="mt-1 text-2xl font-bold tracking-tight">Welcome back</h1></div></div>
          <p className="mt-5 text-sm leading-6 text-slate-400">Sign in to manage your blog, projects, messages, and profile.</p>
          {!isFirebaseConfigured && <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200"><p className="font-semibold">Firebase is not configured yet</p><p className="mt-1">Copy <code>.env.example</code> to <code>.env</code> and add your Firebase Web SDK keys.</p></div>}
          {error && <div role="alert" className="mt-6 flex items-start gap-2.5 rounded-2xl border border-red-400/20 bg-red-400/10 p-3.5 text-xs text-red-200"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /><span>{error}</span></div>}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div><label htmlFor="admin-email" className="block text-xs font-medium text-slate-300">Administrator email</label><input id="admin-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/10 placeholder:text-slate-600" /></div>
            <div><label htmlFor="admin-password" className="block text-xs font-medium text-slate-300">Password</label><div className="relative"><input id="admin-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 pr-11 text-sm text-white outline-none transition focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/10 placeholder:text-slate-600" /><button type="button" onClick={() => setShowPassword((visible) => !visible)} className="absolute right-3 top-5 text-slate-500 hover:text-white" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div></div>
            <button type="submit" disabled={submitting || !isFirebaseConfigured} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-300 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50">{submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Signing in...</> : <><span>Enter dashboard</span><ArrowRight className="h-4 w-4" /></>}</button>
          </form>
          <div className="mt-8 flex items-center gap-2 text-[11px] text-slate-500"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Secure administrator access</div>
        </div>
      </div>
    </div>
  );
}
