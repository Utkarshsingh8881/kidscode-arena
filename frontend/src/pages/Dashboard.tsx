import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import { Zap, Code2, Flame, Award, ChevronRight, Star, Target } from 'lucide-react';
import { TiltCard, FloatingOrb, Floating3DShape } from '../components/3d/Scene3D';

/* ─── Shared Styles ─────────────────────────────────────── */
const mkCard = (dark: boolean) =>
    dark
        ? 'bg-slate-800/60 border border-slate-700/80 shadow-xl shadow-black/20 backdrop-blur-xl'
        : 'bg-white/80 border border-gray-200/80 shadow-lg backdrop-blur-xl';

const mkMuted = (dark: boolean) => dark ? 'text-slate-400' : 'text-slate-500';
const mkHead = (dark: boolean) => dark ? 'text-white' : 'text-slate-900';


/* ─── Fade-up animation helper ─────────────────────────── */
const up = (delay = 0) => ({
    initial: { opacity: 0, y: 20, rotateX: 8 },
    animate: { opacity: 1, y: 0, rotateX: 0 },
    transition: { duration: 0.5, delay, type: 'spring' as const, stiffness: 100 },
});

export default function Dashboard() {
    const { theme } = useAuthStore();
    const [data, setData] = useState<any>(null);
    const [dailyChallenge, setDailyChallenge] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const isDark = theme === 'dark';
    const card = mkCard(isDark);
    const muted = mkMuted(isDark);
    const head = mkHead(isDark);

    useEffect(() => {
        (async () => {
            try {
                const [d, dc] = await Promise.all([
                    api.get('/analytics/student'),
                    api.get('/problems/daily/today'),
                ]);
                setData(d.data);
                setDailyChallenge(dc.data);
            } catch (e) { console.error(e); }
            finally { setLoading(false); }
        })();
    }, []);

    if (loading) return <DashboardSkeleton />;
    if (!data) return (
        <div className="flex items-center justify-center py-32">
            <p className="text-slate-500 text-sm">Failed to load dashboard — please refresh.</p>
        </div>
    );

    const { profile, stats, weeklyProgress, badges } = data;
    const xpInLevel = profile.xp % 200;
    const xpPercent = Math.min((xpInLevel / 200) * 100, 100);
    const diffData = [
        { name: 'Easy', value: stats.solvedByDifficulty.easy, fill: '#22c55e' },
        { name: 'Medium', value: stats.solvedByDifficulty.medium, fill: '#f59e0b' },
        { name: 'Hard', value: stats.solvedByDifficulty.hard, fill: '#ef4444' },
    ];

    return (
        <div className="flex flex-col gap-8 sm:gap-10 w-full relative">
            {/* Background 3D elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                <FloatingOrb size={200} color={isDark ? '#6366f115' : '#6366f108'} x="80%" y="10%" blur={60} />
                <FloatingOrb size={150} color={isDark ? '#ec489910' : '#ec489908'} x="10%" y="60%" blur={50} />
                <Floating3DShape shape="cube" size={30} color={isDark ? '#6366f130' : '#6366f115'} x="90%" y="20%" delay={0} />
                <Floating3DShape shape="ring" size={40} color={isDark ? '#ec489930' : '#ec489915'} x="5%" y="40%" delay={2} />
            </div>

            {/* ══════════════════════════════════════════════════
          Section 1 — Welcome Banner (3D)
      ══════════════════════════════════════════════════ */}
            <motion.div {...up(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 relative z-10"
            >
                <div>
                    <h1 className={`font-display text-2xl sm:text-3xl font-extrabold leading-tight ${head}`}>
                        Hey, {profile.username}! {profile.avatar}
                    </h1>
                    <p className={`mt-1.5 text-sm ${muted}`}>
                        {profile.streak > 0
                            ? `🔥 You're on a ${profile.streak}-day streak — keep going!`
                            : '💪 Solve a problem today to start your streak!'}
                    </p>
                </div>
                <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                >
                    <Link
                        to="/problems"
                        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold px-5 py-3 rounded-xl hover:shadow-lg hover:opacity-95 transition-all text-sm shrink-0"
                    >
                        <Code2 size={16} />
                        Start Solving
                        <ChevronRight size={14} />
                    </Link>
                </motion.div>
            </motion.div>

            {/* ══════════════════════════════════════════════════
          Section 2 — Stat Cards (3D Tilt)
      ══════════════════════════════════════════════════ */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 relative z-10" style={{ perspective: '800px' }}>
                {[
                    { label: 'Total XP', value: profile.xp.toLocaleString(), icon: Zap, bg: 'bg-yellow-400/15', fg: 'text-yellow-400', sub: `Level ${profile.level} · ${profile.rank}`, glow: 'shadow-yellow-500/10' },
                    { label: 'Problems Solved', value: stats.totalSolved, icon: Code2, bg: 'bg-blue-400/15', fg: 'text-blue-400', sub: `out of ${stats.totalProblems} total`, glow: 'shadow-blue-500/10' },
                    { label: 'Current Streak', value: `${profile.streak}d`, icon: Flame, bg: 'bg-orange-400/15', fg: 'text-orange-400', sub: `Best: ${profile.longestStreak} days`, glow: 'shadow-orange-500/10' },
                    { label: 'Badges Earned', value: badges.length, icon: Award, bg: 'bg-purple-400/15', fg: 'text-purple-400', sub: 'Keep solving to earn more', glow: 'shadow-purple-500/10' },
                ].map((s, i) => (
                    <TiltCard key={s.label} intensity={12} className="rounded-2xl">
                        <motion.div {...up(i * 0.07)}
                            className={`${card} rounded-2xl p-5 sm:p-6 flex items-center gap-4 sm:gap-5 shadow-xl ${s.glow}`}
                        >
                            <motion.div
                                animate={{ y: [0, -4, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                                className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}
                            >
                                <s.icon size={22} className={s.fg} />
                            </motion.div>
                            <div className="min-w-0 flex-1">
                                <p className={`text-[11px] font-semibold uppercase tracking-wider ${muted} mb-0.5`}>{s.label}</p>
                                <motion.p
                                    key={String(s.value)}
                                    initial={{ rotateX: -60, opacity: 0 }}
                                    animate={{ rotateX: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1, type: 'spring' }}
                                    className={`text-xl sm:text-2xl font-display font-extrabold ${head} leading-none`}
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    {s.value}
                                </motion.p>
                                <p className={`text-[11px] ${muted} mt-1 truncate`}>{s.sub}</p>
                            </div>
                        </motion.div>
                    </TiltCard>
                ))}
            </div>

            {/* ══════════════════════════════════════════════════
          Section 3 — Profile Card + Weekly Chart
      ══════════════════════════════════════════════════ */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">

                {/* Profile card */}
                <TiltCard intensity={8} className="rounded-2xl">
                    <motion.div {...up(0.12)} className={`${card} rounded-2xl p-5 sm:p-7 flex flex-col gap-6`}>

                        {/* Avatar + name */}
                        <div className="flex items-center gap-4 min-w-0">
                            <motion.div
                                whileHover={{ rotateY: 20, scale: 1.1 }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-4xl shadow-lg shrink-0"
                            >
                                {profile.avatar}
                            </motion.div>
                            <div className="min-w-0">
                                <h3 className={`font-display text-lg font-bold leading-tight ${head}`}>{profile.username}</h3>
                                <p className={`text-sm ${muted}`}>Grade {profile.grade}</p>
                                <div className="flex items-center gap-2 mt-1.5">
                                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${profile.rank === 'Gold' ? 'bg-yellow-400/20 text-yellow-400' :
                                        profile.rank === 'Silver' ? 'bg-slate-400/20  text-slate-400' :
                                            'bg-amber-500/20 text-amber-400'}`}>
                                        {profile.rank}
                                    </span>
                                    <span className={`text-[11px] ${muted}`}>Level {profile.level}</span>
                                </div>
                            </div>
                        </div>

                        {/* XP bar with 3D effect */}
                        <div>
                            <div className="flex justify-between text-xs mb-2">
                                <span className={`font-semibold ${head}`}>XP Progress</span>
                                <span className={muted}>{xpInLevel} / 200 XP</span>
                            </div>
                            <div className={`h-3 rounded-full overflow-hidden ${isDark ? 'bg-slate-700' : 'bg-gray-100'} relative`}>
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${xpPercent}%` }}
                                    transition={{ duration: 1.4, ease: 'easeOut', delay: 0.4 }}
                                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500 relative"
                                >
                                    {/* Shimmer on bar */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shine_2s_ease-in-out_infinite]" />
                                </motion.div>
                            </div>
                            <p className={`text-[11px] ${muted} mt-1.5`}>{200 - xpInLevel} XP to Level {profile.level + 1}</p>
                        </div>

                        {/* Streak tile with 3D */}
                        <motion.div
                            whileHover={{ scale: 1.02, rotateX: -2 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className={`flex items-center justify-between rounded-xl px-4 py-3 ${isDark ? 'bg-slate-700/60' : 'bg-orange-50'}`}
                        >
                            <div className="flex items-center gap-3">
                                <motion.span
                                    animate={{ rotateY: [0, 15, 0], scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="text-3xl inline-block"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    🔥
                                </motion.span>
                                <div>
                                    <p className={`text-[11px] ${muted}`}>Current Streak</p>
                                    <p className="text-xl font-display font-extrabold text-orange-500">{profile.streak} Days</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`text-[11px] ${muted}`}>Personal Best</p>
                                <p className={`text-lg font-display font-bold ${head}`}>{profile.longestStreak}d</p>
                            </div>
                        </motion.div>

                        {/* Pro / Upgrade */}
                        {profile.subscription === 'free' ? (
                            <motion.div
                                whileHover={{ scale: 1.02, rotateY: 2 }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className={`rounded-xl border-2 border-dashed p-4 ${isDark ? 'border-primary-700 bg-primary-900/10' : 'border-primary-200 bg-primary-50'}`}
                            >
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <Star size={13} className="text-primary-500" />
                                    <span className="text-xs font-bold text-primary-600 dark:text-primary-400">Upgrade to Pro</span>
                                </div>
                                <p className={`text-[11px] ${muted} mb-3`}>Unlock hard problems, bonus XP & early hackathon access.</p>
                                <motion.button
                                    whileHover={{ scale: 1.03, boxShadow: '0 8px 25px rgba(99,102,241,0.3)' }}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:shadow-md transition-all"
                                >
                                    Upgrade Now →
                                </motion.button>
                            </motion.div>
                        ) : (
                            <div className={`flex items-center gap-2 px-4 py-3 rounded-xl ${isDark ? 'bg-green-900/20' : 'bg-green-50'}`}>
                                <Star size={14} className="text-green-500 fill-green-500" />
                                <span className="text-sm font-bold text-green-600 dark:text-green-400">Pro Member ✨</span>
                            </div>
                        )}

                        {/* View profile link */}
                        <Link
                            to="/profile"
                            className={`w-full flex items-center justify-center gap-1.5 text-sm font-semibold py-2.5 rounded-xl border transition-all ${isDark ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-gray-200 text-slate-700 hover:bg-gray-50'
                                }`}
                        >
                            View Full Profile →
                        </Link>
                    </motion.div>
                </TiltCard>

                {/* Weekly chart */}
                <TiltCard intensity={5} className="lg:col-span-2 rounded-2xl min-w-0">
                    <motion.div {...up(0.18)} className={`${card} rounded-2xl p-6 sm:p-8 flex flex-col gap-6 min-w-0 overflow-hidden`}>
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div>
                                <h3 className={`font-display text-base font-bold ${head}`}>Weekly Activity</h3>
                                <p className={`text-xs ${muted} mt-0.5`}>Problems solved & XP earned this week</p>
                            </div>
                            <div className="flex items-center gap-4 text-xs shrink-0">
                                <span className="flex items-center gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-primary-500 inline-block" /> <span className={muted}>XP</span>
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-purple-500 inline-block" /> <span className={muted}>Problems</span>
                                </span>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={240}>
                            <AreaChart data={weeklyProgress} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gXP" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gProb" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#1e293b' : '#f1f5f9'} />
                                <XAxis dataKey="day" tick={{ fontSize: 11, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: isDark ? '#64748b' : '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{
                                    background: isDark ? '#0f172a' : '#fff',
                                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                                    borderRadius: 12,
                                    fontSize: 12,
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.16)',
                                    backdropFilter: 'blur(10px)',
                                }} />
                                <Area type="monotone" dataKey="xp" name="XP" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gXP)" dot={false} />
                                <Area type="monotone" dataKey="problems" name="Problems" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#gProb)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </motion.div>
                </TiltCard>
            </div>

            {/* ══════════════════════════════════════════════════
          Section 4 — Activity Heatmap  (full width)
      ══════════════════════════════════════════════════ */}
            <TiltCard intensity={4} className="rounded-2xl relative z-10">
                <motion.div {...up(0.22)} className={`${card} rounded-2xl p-5 sm:p-7`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                        <div>
                            <h3 className={`font-display text-base font-bold ${head}`}>Activity Heatmap</h3>
                            <p className={`text-xs ${muted} mt-0.5`}>Your coding activity over the last 12 weeks</p>
                        </div>
                        <div className={`flex items-center gap-1.5 text-[11px] ${muted} shrink-0`}>
                            <span>Less</span>
                            {[0, 1, 2, 3, 4].map(n => (
                                <span key={n} className={`w-3.5 h-3.5 rounded-sm inline-block ${n === 0 ? (isDark ? 'bg-slate-700' : 'bg-gray-100') : n === 1 ? 'bg-green-200' : n === 2 ? 'bg-green-300' : n === 3 ? 'bg-green-500' : 'bg-green-600'
                                    }`} />
                            ))}
                            <span>More</span>
                        </div>
                    </div>
                    <div className="overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0">
                        <ActivityHeatmap heatmap={data.heatmap} isDark={isDark} />
                    </div>
                </motion.div>
            </TiltCard>

            {/* ══════════════════════════════════════════════════
          Section 5 — Daily Challenge / Breakdown / Badges (3D)
      ══════════════════════════════════════════════════ */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">

                {/* Daily challenge with 3D */}
                {dailyChallenge?.problem ? (
                    <TiltCard intensity={10} className="rounded-2xl">
                        <motion.div {...up(0.28)} className="relative overflow-hidden rounded-2xl p-6 text-white bg-gradient-to-br from-violet-600 via-primary-600 to-cyan-500 h-full">
                            <span className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full block" />
                            <span className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 rounded-full block" />
                            {/* 3D floating cube */}
                            <Floating3DShape shape="cube" size={25} color="#ffffff" x="85%" y="10%" delay={0} />
                            <div className="relative space-y-3">
                                <div className="flex items-center gap-2 text-white/70">
                                    <Target size={14} />
                                    <span className="text-[10px] font-bold uppercase tracking-widest">Daily Challenge</span>
                                </div>
                                <h3 className="font-display text-xl font-extrabold leading-snug">{dailyChallenge.problem.title}</h3>
                                <div className="flex items-center gap-2">
                                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${dailyChallenge.problem.difficulty === 'easy' ? 'bg-green-400/30 text-green-100' :
                                        dailyChallenge.problem.difficulty === 'medium' ? 'bg-yellow-400/30 text-yellow-100' :
                                            'bg-red-400/30 text-red-100'}`}>
                                        {dailyChallenge.problem.difficulty}
                                    </span>
                                    <span className="text-[11px] bg-white/20 px-2.5 py-1 rounded-full font-bold">
                                        +{dailyChallenge.bonusXp} Bonus XP
                                    </span>
                                </div>
                                <motion.div
                                    whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Link
                                        to={`/problems/${dailyChallenge.problem.id}`}
                                        className="inline-flex items-center gap-2 bg-white text-primary-700 text-sm font-bold px-4 py-2.5 rounded-xl shadow-lg mt-2"
                                    >
                                        Solve Challenge <ChevronRight size={14} />
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    </TiltCard>
                ) : (
                    <TiltCard intensity={8} className="rounded-2xl">
                        <motion.div {...up(0.28)} className={`${card} rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[220px]`}>
                            <Target size={36} className={`${muted} opacity-30`} />
                            <p className={`text-sm font-semibold ${head}`}>No Daily Challenge</p>
                            <p className={`text-xs ${muted}`}>Check back soon!</p>
                        </motion.div>
                    </TiltCard>
                )}

                {/* Problem breakdown */}
                <TiltCard intensity={8} className="rounded-2xl">
                    <motion.div {...up(0.34)} className={`${card} rounded-2xl p-5 sm:p-6 h-full`}>
                        <h3 className={`font-display text-base font-bold ${head}`}>Problem Breakdown</h3>
                        <p className={`text-[11px] ${muted} mt-0.5 mb-5`}>Solved by difficulty level</p>
                        <div className="flex items-center gap-4 min-w-0">
                            <PieChart width={112} height={112}>
                                <Pie data={diffData} cx="50%" cy="50%" innerRadius={32} outerRadius={52}
                                    dataKey="value" paddingAngle={4} startAngle={90} endAngle={-270}>
                                    {diffData.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                </Pie>
                            </PieChart>
                            <div className="flex-1 space-y-3">
                                {diffData.map(d => (
                                    <div key={d.name} className="flex items-center gap-2">
                                        <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: d.fill }} />
                                        <span className={`text-xs flex-1 ${muted}`}>{d.name}</span>
                                        <span className={`text-sm font-extrabold ${head}`}>{d.value}</span>
                                    </div>
                                ))}
                                <div className={`pt-2.5 border-t ${isDark ? 'border-slate-700' : 'border-gray-100'}`}>
                                    <div className="flex justify-between text-xs">
                                        <span className={muted}>Total</span>
                                        <span className={`font-extrabold ${head}`}>{stats.totalSolved}/{stats.totalProblems}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </TiltCard>

                {/* Badges with 3D flip */}
                <TiltCard intensity={8} className="rounded-2xl">
                    <motion.div {...up(0.40)} className={`${card} rounded-2xl p-5 sm:p-6 h-full`}>
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h3 className={`font-display text-base font-bold ${head}`}>Badges</h3>
                                <p className={`text-[11px] ${muted} mt-0.5`}>{badges.length} earned so far</p>
                            </div>
                            <Award size={18} className="text-purple-400" />
                        </div>
                        {badges.length > 0 ? (
                            <div className="grid grid-cols-3 gap-3">
                                {badges.slice(0, 9).map((b: any) => (
                                    <motion.div
                                        key={b.id}
                                        title={`${b.name}: ${b.description}`}
                                        whileHover={{ scale: 1.15, rotateY: 15, z: 20 }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                        className={`flex flex-col items-center p-2.5 rounded-xl cursor-default ${isDark ? 'bg-slate-700/60' : 'bg-gray-50'}`}
                                    >
                                        <span className="text-2xl mb-1">{b.icon}</span>
                                        <span className={`text-[10px] font-semibold text-center leading-tight ${muted}`}>{b.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-32 text-center gap-2">
                                <Award size={32} className={`${muted} opacity-20`} />
                                <p className={`text-sm ${muted}`}>No badges yet</p>
                                <p className={`text-[11px] ${muted}`}>Solve problems to earn them</p>
                            </div>
                        )}
                    </motion.div>
                </TiltCard>
            </div>

            {/* ══════════════════════════════════════════════════
          Section 6 — Hackathon Banner (3D)
      ══════════════════════════════════════════════════ */}
            <TiltCard intensity={6} className="rounded-2xl relative z-10">
                <motion.div {...up(0.44)} className="relative overflow-hidden rounded-2xl p-7 text-white bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500">
                    <span className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full block" />
                    <span className="absolute right-32 bottom-0 w-20 h-20 bg-white/5  rounded-full block" />
                    <Floating3DShape shape="diamond" size={30} color="#ffffff" x="70%" y="5%" delay={0} />
                        <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5">
                        <motion.span
                            animate={{ rotateY: [0, 360] }}
                            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                            className="text-5xl inline-block"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            🏆
                        </motion.span>
                        <div className="flex-1">
                            <h3 className="font-display text-xl font-extrabold">Weekend Hackathon is LIVE!</h3>
                            <p className="text-white/80 text-sm mt-1">Compete with coders worldwide. Win certificates, badges, and glory!</p>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.08, boxShadow: '0 15px 40px rgba(0,0,0,0.2)' }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                to="/hackathons"
                                className="shrink-0 w-full sm:w-auto text-center bg-white text-orange-700 font-bold px-7 py-3 rounded-xl shadow-xl text-sm inline-block"
                            >
                                Join Now →
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </TiltCard>

            {/* ══════════════════════════════════════════════════
          Section 7 — Quick Access (3D Cards)
      ══════════════════════════════════════════════════ */}
            <motion.div {...up(0.50)} className="relative z-10">
                <h3 className={`font-display text-base font-bold ${head} mb-4`}>Quick Access</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" style={{ perspective: '600px' }}>
                    {[
                        { icon: '📚', label: 'Practice', sub: 'Code Problems', to: '/problems', from: 'from-blue-500', to_: 'to-cyan-500' },
                        { icon: '🏆', label: 'Compete', sub: 'Hackathons', to: '/hackathons', from: 'from-yellow-500', to_: 'to-orange-500' },
                        { icon: '👨‍💻', label: 'Learn', sub: '1:1 Mentoring', to: '/mentors', from: 'from-purple-500', to_: 'to-pink-500' },
                        { icon: '🏅', label: 'Rankings', sub: 'Leaderboard', to: '/leaderboard', from: 'from-green-500', to_: 'to-teal-500' },
                    ].map((a, i) => (
                        <motion.div
                            key={a.to}
                            whileHover={{
                                scale: 1.05,
                                rotateX: -5,
                                rotateY: 5,
                                boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                            }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, y: 20, rotateX: 10 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ delay: 0.5 + i * 0.08, type: 'spring' }}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <Link to={a.to}
                                className={`group relative overflow-hidden p-5 rounded-2xl bg-gradient-to-br ${a.from} ${a.to_} text-white block`}>
                                <motion.span
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                                    className="text-3xl block mb-3"
                                >
                                    {a.icon}
                                </motion.span>
                                <p className="font-display font-bold text-sm">{a.label}</p>
                                <p className="text-white/70 text-xs mt-0.5">{a.sub}</p>
                                <ChevronRight size={16} className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-80 transition-opacity" />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

        </div>
    );
}

/* ─── Activity Heatmap ─────────────────────────────────── */
function ActivityHeatmap({ heatmap, isDark }: { heatmap: Record<string, number>; isDark: boolean }) {
    const WEEKS = 26;
    const days = Object.entries(heatmap)
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-(WEEKS * 7));

    const color = (n: number) =>
        n === 0 ? (isDark ? 'bg-slate-700/70' : 'bg-gray-100') :
            n === 1 ? (isDark ? 'bg-green-900' : 'bg-green-200') :
                n === 2 ? (isDark ? 'bg-green-700' : 'bg-green-300') :
                    n === 3 ? (isDark ? 'bg-green-500' : 'bg-green-400') :
                        (isDark ? 'bg-green-400' : 'bg-green-600');

    const DAY_LABELS = ['Sun', 'Mon', '', 'Wed', '', 'Fri', ''];
    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return (
        <div className="flex gap-3 w-full">
            {/* Day-of-week labels */}
            <div className="flex flex-col justify-around pt-5 shrink-0 gap-1">
                {DAY_LABELS.map((d, i) => (
                    <span key={i} className={`text-[10px] w-6 leading-none ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>{d}</span>
                ))}
            </div>
            {/* Grid */}
            <div className="flex-1 min-w-0">
                {/* Month labels */}
                <div className="flex mb-1.5 gap-1">
                    {Array.from({ length: WEEKS }, (_, col) => {
                        const idx = col * 7;
                        if (idx >= days.length) return <div key={col} className="flex-1" />;
                        const [date] = days[idx];
                        const d = new Date(date);
                        const showMonth = d.getDate() <= 7;
                        return (
                            <div key={col} className="flex-1 min-w-0 overflow-hidden">
                                {showMonth
                                    ? <span className={`text-[10px] font-medium whitespace-nowrap ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{MONTH_NAMES[d.getMonth()]}</span>
                                    : null}
                            </div>
                        );
                    })}
                </div>
                {/* Cells */}
                <div className="flex gap-1">
                    {Array.from({ length: WEEKS }, (_, col) => (
                        <div key={col} className="flex flex-col gap-1 flex-1 min-w-0">
                            {Array.from({ length: 7 }, (_, row) => {
                                const idx = col * 7 + row;
                                const entry = days[idx];
                                const count = entry ? Number(entry[1]) : 0;
                                const dateStr = entry ? entry[0] : '';
                                return (
                                    <div key={row}
                                        title={dateStr ? `${dateStr}: ${count} submission${count !== 1 ? 's' : ''}` : ''}
                                        className={`w-full aspect-square rounded-sm transition-transform hover:scale-125 cursor-default ${color(count)}`}
                                    />
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

/* ─── Loading Skeleton ─────────────────────────────────── */
function DashboardSkeleton() {
    return (
        <div className="flex flex-col gap-8 pb-10 animate-pulse">
            <div className="h-12 bg-gray-100 dark:bg-slate-800 rounded-xl w-80" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[...Array(4)].map((_, i) => <div key={i} className="h-24 bg-gray-100 dark:bg-slate-800 rounded-2xl" />)}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="h-80 bg-gray-100 dark:bg-slate-800 rounded-2xl" />
                <div className="lg:col-span-2 h-80 bg-gray-100 dark:bg-slate-800 rounded-2xl" />
            </div>
            <div className="h-40 bg-gray-100 dark:bg-slate-800 rounded-2xl" />
        </div>
    );
}
