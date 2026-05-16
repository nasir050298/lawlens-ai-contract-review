import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { motion } from 'framer-motion';
import {
  AlertTriangle, Bot, CheckCircle2, ChevronRight, FileText, Gavel,
  LockKeyhole, Mail, Scale, Search, Shield, Sparkles, Upload, UserRound
} from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { analyzeContract, getDashboard, login } from './api';
import { navItems, riskSeries, clauseStats, reports } from './data';
import type { ReviewResult, User } from './types';

function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [email, setEmail] = useState('admin@lawlens.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(email, password);
      onLogin(data.user);
    } catch {
      setError('Invalid demo credentials. Try admin@lawlens.ai / password123');
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden legal-grid">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/60 via-violet-950/25 to-amber-950/10" />
      <motion.div
        className="absolute left-10 top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-16 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />
      <section className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-10">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-100">
              <Sparkles className="h-4 w-4" /> Legal AI Document Intelligence
            </div>
            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white md:text-7xl">
              Review contracts with <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-amber-200 bg-clip-text text-transparent">AI risk insight.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              LawLens AI analyzes contracts, detects key clauses, flags missing terms, scores risk, and organizes legal obligations in a premium legal-tech dashboard.
            </p>
            <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
              {[
                ['1.2k+', 'Contracts reviewed'],
                ['94%', 'Clause detection demo'],
                ['24/7', 'Risk monitoring']
              ].map(([a,b]) => (
                <div key={b} className="glass rounded-3xl p-5">
                  <p className="text-2xl font-black text-amber-200">{a}</p>
                  <p className="text-sm text-slate-400">{b}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form onSubmit={submit} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7, delay: .15 }} className="glass relative overflow-hidden rounded-[2rem] p-8">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300" />
            <div className="mb-8 flex items-center gap-4">
              <div className="rounded-2xl bg-gradient-to-br from-violet-500 to-amber-400 p-3 shadow-legal">
                <Scale className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black">LawLens AI</h2>
                <p className="text-sm text-slate-400">Secure legal review console</p>
              </div>
            </div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">Email</label>
            <div className="input-shell mb-5">
              <Mail className="h-5 w-5 shrink-0 text-amber-300" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <label className="mb-2 block text-sm font-semibold text-slate-300">Password</label>
            <div className="input-shell mb-6">
              <LockKeyhole className="h-5 w-5 shrink-0 text-amber-300" />
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p className="mb-4 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}
            <button className="btn-primary w-full">Enter Legal AI Dashboard</button>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
              <p className="font-semibold text-amber-100">Demo accounts</p>
              <p>admin@lawlens.ai / password123</p>
              <p>analyst@lawlens.ai / password123</p>
              <p>compliance@lawlens.ai / password123</p>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}

function Sidebar({ user }: { user: User }) {
  return (
    <aside className="hidden min-h-screen w-80 border-r border-violet-300/10 bg-slate-950/60 p-5 backdrop-blur-xl lg:block">
      <div className="mb-8 flex items-center gap-3 rounded-3xl gold-glass p-4">
        <div className="rounded-2xl bg-gradient-to-br from-violet-500 to-amber-400 p-3">
          <Scale className="h-7 w-7" />
        </div>
        <div>
          <h1 className="text-xl font-black">LawLens AI</h1>
          <p className="text-xs text-slate-400">Contract Intelligence</p>
        </div>
      </div>
      <nav className="space-y-2">
        {navItems.map((item, i) => (
          <button key={item.label} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${i===0 ? 'bg-gradient-to-r from-violet-500/30 to-amber-400/20 text-white border border-amber-300/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-8 rounded-3xl border border-violet-300/15 bg-white/5 p-4">
        <p className="text-sm text-slate-400">Logged in as</p>
        <p className="font-bold">{user.name}</p>
        <p className="text-sm text-amber-200">{user.role}</p>
      </div>
    </aside>
  );
}

function StatCard({ icon: Icon, label, value, sub }: any) {
  return (
    <motion.div whileHover={{ y: -5 }} className="glass rounded-3xl p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-2xl bg-violet-400/10 p-3 text-amber-200">
          <Icon className="h-6 w-6" />
        </div>
        <span className="badge border-emerald-300/30 bg-emerald-400/10 text-emerald-200">Live</span>
      </div>
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-black">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{sub}</p>
    </motion.div>
  );
}

function ContractAnalyzer({ onResult }: { onResult: (r: ReviewResult) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [contractType, setContractType] = useState('Service Agreement');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const data = await analyzeContract(file, contractType);
      onResult(data.result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass rounded-[2rem] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black">Contract Analyzer</h2>
          <p className="text-slate-400">Upload a legal document and run AI-style risk review.</p>
        </div>
        <FileText className="h-8 w-8 text-amber-200" />
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_220px_auto]">
        <label className="flex cursor-pointer items-center gap-4 rounded-3xl border border-dashed border-violet-300/30 bg-slate-950/40 p-5 transition hover:border-amber-300/50">
          <Upload className="h-7 w-7 text-amber-200" />
          <div>
            <p className="font-bold">{file ? file.name : 'Upload contract document'}</p>
            <p className="text-sm text-slate-400">PDF, DOCX, TXT supported in demo UI</p>
          </div>
          <input type="file" className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        </label>
        <select value={contractType} onChange={(e) => setContractType(e.target.value)} className="rounded-3xl border border-violet-300/20 bg-slate-950/60 px-4 py-3 outline-none">
          <option>NDA</option>
          <option>Service Agreement</option>
          <option>Employment Contract</option>
          <option>Software License</option>
          <option>Lease Agreement</option>
        </select>
        <button disabled={!file || loading} onClick={submit} className="btn-primary disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>
      </div>
      <div className="relative mt-6 overflow-hidden rounded-3xl border border-violet-300/15 bg-slate-950/50 p-5">
        <div className="absolute left-0 right-0 top-0 h-24 bg-gradient-to-b from-amber-300/15 to-transparent animate-scan" />
        <div className="grid gap-4 md:grid-cols-3">
          {['Clause detection', 'Risk scoring', 'Compliance review'].map((x) => (
            <div key={x} className="rounded-2xl bg-white/5 p-4">
              <CheckCircle2 className="mb-3 h-5 w-5 text-emerald-300" />
              <p className="font-semibold">{x}</p>
              <p className="text-sm text-slate-400">Ready for review workflow</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReviewResultPanel({ result }: { result: ReviewResult | null }) {
  if (!result) {
    return (
      <div className="glass rounded-[2rem] p-6">
        <h2 className="mb-2 text-2xl font-black">AI Review Result</h2>
        <p className="text-slate-400">Upload a contract to generate risk score, clause findings, and obligations.</p>
        <div className="mt-6 rounded-3xl border border-violet-300/15 bg-white/5 p-6 text-center">
          <Gavel className="mx-auto mb-4 h-12 w-12 text-amber-200" />
          <p className="font-semibold">No contract analyzed yet</p>
          <p className="text-sm text-slate-400">The demo engine will generate a legal-review style report.</p>
        </div>
      </div>
    );
  }
  const color = result.riskScore > 75 ? 'text-red-300 border-red-300/30 bg-red-400/10' : result.riskScore > 45 ? 'text-amber-200 border-amber-300/30 bg-amber-400/10' : 'text-emerald-200 border-emerald-300/30 bg-emerald-400/10';
  return (
    <div className="glass rounded-[2rem] p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black">{result.fileName}</h2>
          <p className="text-slate-400">{result.contractType} • AI-generated demo review</p>
        </div>
        <span className={`badge ${color}`}>{result.riskLevel} Risk</span>
      </div>
      <div className="mb-5 rounded-3xl gold-glass p-5">
        <p className="text-sm text-slate-300">Risk Score</p>
        <div className="mt-2 flex items-end gap-3">
          <p className="text-5xl font-black text-amber-100">{result.riskScore}</p>
          <p className="pb-2 text-slate-400">/ 100</p>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-300">{result.summary}</p>
      </div>
      <h3 className="mb-3 font-bold">Clause Findings</h3>
      <div className="space-y-3">
        {result.clauses.map((c) => (
          <div key={c.name} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold">{c.name}</p>
              <span className="text-sm text-amber-200">{c.confidence}%</span>
            </div>
            <p className="mt-1 text-sm text-slate-400">{c.status} — {c.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dashboard({ user, onLogout }: { user: User; onLogout: () => void }) {
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    getDashboard().then(setStats).catch(() => {});
    const socket = io('http://localhost:5000');
    socket.on('legal-alert', (a) => setAlerts((prev) => [a.message, ...prev].slice(0, 4)));
    return () => { socket.disconnect(); };
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} />
      <main className="flex-1 overflow-hidden p-5 lg:p-8">
        <header className="mb-8 flex flex-col justify-between gap-4 rounded-[2rem] border border-violet-300/10 bg-slate-950/50 p-5 backdrop-blur-xl md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-amber-200">Legal AI Command Center</p>
            <h1 className="text-3xl font-black">Contract Review & Risk Intelligence</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-soft"><Search className="inline h-4 w-4" /> Search</button>
            <button className="btn-soft" onClick={onLogout}>Logout</button>
          </div>
        </header>

        <section className="mb-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={FileText} label="Contracts Reviewed" value={stats?.contractsReviewed || '1,248'} sub="+18% this month" />
          <StatCard icon={AlertTriangle} label="High Risk Cases" value={stats?.highRisk || '37'} sub="12 escalated" />
          <StatCard icon={Shield} label="Compliance Score" value="92%" sub="Across active reviews" />
          <StatCard icon={UserRound} label="Legal Reviewers" value="24" sub="8 online now" />
        </section>

        <section className="mb-8 grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
          <ContractAnalyzer onResult={setResult} />
          <ReviewResultPanel result={result} />
        </section>

        <section className="mb-8 grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
          <div className="glass rounded-[2rem] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-black">Risk Trend Analytics</h2>
              <BarChart3Icon />
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskSeries}>
                  <defs>
                    <linearGradient id="low" x1="0" x2="0" y1="0" y2="1"><stop offset="5%" stopColor="#34d399" stopOpacity={0.5}/><stop offset="95%" stopColor="#34d399" stopOpacity={0}/></linearGradient>
                    <linearGradient id="high" x1="0" x2="0" y1="0" y2="1"><stop offset="5%" stopColor="#fbbf24" stopOpacity={0.55}/><stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(196,181,253,.2)', borderRadius: 16 }} />
                  <Area type="monotone" dataKey="low" stroke="#34d399" fill="url(#low)" />
                  <Area type="monotone" dataKey="medium" stroke="#a855f7" fill="rgba(168,85,247,.12)" />
                  <Area type="monotone" dataKey="high" stroke="#fbbf24" fill="url(#high)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass rounded-[2rem] p-6">
            <h2 className="mb-5 text-2xl font-black">Clause Coverage</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={clauseStats} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
                  <XAxis type="number" stroke="#94a3b8" />
                  <YAxis type="category" dataKey="name" width={100} stroke="#94a3b8" />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(196,181,253,.2)', borderRadius: 16 }} />
                  <Bar dataKey="value" fill="#fbbf24" radius={[0, 10, 10, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1fr_.8fr]">
          <div className="glass rounded-[2rem] p-6">
            <h2 className="mb-5 text-2xl font-black">Recent Legal Reports</h2>
            <div className="space-y-3">
              {reports.map((r) => (
                <div key={r.title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <p className="font-bold">{r.title}</p>
                    <p className="text-sm text-slate-400">{r.owner} • {r.status}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-amber-200">{r.score}/100</span>
                    <ChevronRight className="h-5 w-5 text-slate-500" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-[2rem] p-6">
            <div className="mb-4 flex items-center gap-3">
              <Bot className="h-6 w-6 text-amber-200" />
              <h2 className="text-2xl font-black">AI Legal Assistant</h2>
            </div>
            <div className="rounded-3xl border border-violet-300/15 bg-slate-950/50 p-5">
              <p className="text-slate-300">Ask questions like:</p>
              <div className="mt-4 space-y-3 text-sm text-slate-400">
                <p>• Which clauses are missing from this NDA?</p>
                <p>• What are the payment obligations?</p>
                <p>• Is liability limitation too risky?</p>
                <p>• Summarize this contract for business review.</p>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {alerts.map((a, i) => (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} key={i} className="rounded-2xl border border-amber-300/20 bg-amber-400/10 p-3 text-sm text-amber-100">
                  {a}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function BarChart3Icon() {
  return <div className="rounded-2xl bg-violet-400/10 p-3 text-amber-200"><Scale className="h-6 w-6" /></div>;
}

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('lawlens-user');
    return raw ? JSON.parse(raw) : null;
  });

  const handleLogin = (u: User) => {
    localStorage.setItem('lawlens-user', JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem('lawlens-user');
    setUser(null);
  };

  return user ? <Dashboard user={user} onLogout={logout} /> : <Login onLogin={handleLogin} />;
}
