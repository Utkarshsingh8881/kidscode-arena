import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import { Trophy, Flame, Code, TrendingUp } from 'lucide-react';
import { TiltCard, FloatingOrb, Floating3DShape, StarField } from '../components/3d/Scene3D';

const rankBadge = (rank: string) => {
    switch (rank) {
        case 'Diamond': return { emoji: '👑', color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/30' };
        case 'Platinum': return { emoji: '💎', color: 'text-cyan-500', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' };
        case 'Gold': return { emoji: '🥇', color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' };
        case 'Silver': return { emoji: '🥈', color: 'text-slate-400', bg: 'bg-slate-400/10', border: 'border-slate-400/30' };
        default: return { emoji: '🥉', color: 'text-amber-600', bg: 'bg-amber-500/10', border: 'border-amber-500/30' };
    }
};

const podiumConfig = [
    { height: 160, gradient: 'from-yellow-400 via-yellow-500 to-amber-600', shadow: 'shadow-yellow-500/30', crown: true, label: '1st' },
    { height: 120, gradient: 'from-slate-300 via-slate-400 to-slate-500', shadow: 'shadow-slate-400/30', crown: false, label: '2nd' },
    { height: 100, gradient: 'from-amber-500 via-amber-600 to-orange-700', shadow: 'shadow-amber-500/30', crown: false, label: '3rd' },
];

export default function Leaderboard() {
    const { user, theme } = useAuthStore();
    const [leaders, setLeaders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const isDark = theme === 'dark';
    const card = isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-white/80 border-gray-200/80 backdrop-blur-xl';
    const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

    useEffect(() => {
        api.get('/auth/leaderboard').then(({ data }) => {
            setLeaders(data);
        }).finally(() => setLoading(false));
    }, []);

    const myRank = leaders.findIndex(l => l.id === user?.id) + 1;
    const top3 = leaders.slice(0, 3);
    const rest = leaders.slice(3);

    return (
        <div className="flex flex-col gap-8 sm:gap-10 relative">
            {/* Background 3D elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                <FloatingOrb size={250} color={isDark ? '#fbbf2415' : '#fbbf2408'} x="70%" y="20%" blur={70} />
                <FloatingOrb size={180} color={isDark ? '#6366f110' : '#6366f108'} x="15%" y="60%" blur={50} />
                <Floating3DShape shape="diamond" size={35} color={isDark ? '#fbbf2430' : '#fbbf2418'} x="88%" y="15%" delay={0} />
                <Floating3DShape shape="ring" size={45} color={isDark ? '#6366f125' : '#6366f112'} x="8%" y="45%" delay={2} />
                {isDark && <StarField count={20} />}
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div>
                    <div className="flex items-center gap-3 mb-1 min-w-0">
                        <motion.div
                            whileHover={{ rotateY: 20, scale: 1.15 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-yellow-500/25"
                        >
                            <Trophy size={20} className="text-white" />
                        </motion.div>
                        <h1 className={`font-display text-2xl sm:text-3xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>Global Leaderboard</h1>
                    </div>
                    <p className={`text-sm mt-1 ${textMuted}`}>Top coders ranked by XP. Can you reach #1?</p>
                </div>
                <div className={`flex items-center gap-2 text-xs font-medium ${textMuted}`}>
                    <TrendingUp size={14} />
                    <span>Updated in real-time</span>
                </div>
            </div>

            {/* My rank banner with 3D */}
            {myRank > 0 && (
                <TiltCard intensity={8} className="rounded-2xl relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20, rotateX: 10 }}
                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                        className="relative overflow-hidden bg-gradient-to-r from-primary-600 via-accent-600 to-pink-600 rounded-2xl p-6 text-white shine-effect"
                    >
                        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
                        <div className="absolute right-20 -bottom-8 w-24 h-24 bg-white/5 rounded-full" />
                        <Floating3DShape shape="cube" size={20} color="#ffffff" x="80%" y="10%" delay={0} />
                        <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                            <motion.div
                                initial={{ rotateX: -90, opacity: 0 }}
                                animate={{ rotateX: 0, opacity: 1 }}
                                transition={{ duration: 0.6, type: 'spring', delay: 0.2 }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className="text-5xl font-display font-extrabold"
                            >
                                <span className="text-white/40 text-3xl">#</span>{myRank}
                            </motion.div>
                            <div className="hidden sm:block h-12 w-px bg-white/20" />
                            <div className="flex items-center gap-3 min-w-0">
                                <motion.div
                                    whileHover={{ rotateY: 15, scale: 1.1 }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                    className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl backdrop-blur-sm"
                                >
                                    {user?.avatar}
                                </motion.div>
                                <div>
                                    <p className="font-bold text-lg">{user?.username}</p>
                                    <p className="text-white/70 text-sm">{user?.xp?.toLocaleString()} XP • {user?.rank}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </TiltCard>
            )}

            {loading ? (
                <div className="space-y-3">
                    {[...Array(10)].map((_, i) => <div key={i} className="h-16 rounded-2xl bg-gray-200 dark:bg-slate-700 animate-pulse" />)}
                </div>
            ) : (
                <>
                    {/* ═══ Top 3 — Premium 3D Podium ═══ */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 sm:items-end pt-2 sm:pt-8 relative z-10" style={{ perspective: '800px' }}>
                        {/* Display order: 2nd, 1st, 3rd */}
                        {[1, 0, 2].map((displayIdx) => {
                            const leader = top3[displayIdx];
                            if (!leader) return <div key={displayIdx} />;
                            const config = podiumConfig[displayIdx];
                            const rb = rankBadge(leader.rank);
                            const isMe = leader.id === user?.id;

                            return (
                                <TiltCard key={leader.id} intensity={14} className="flex flex-col items-center relative">
                                    <motion.div
                                        initial={{ opacity: 0, y: 80, rotateX: 20 }}
                                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                        transition={{ delay: displayIdx * 0.15 + 0.2, duration: 0.7, type: 'spring', stiffness: 80 }}
                                        className="flex flex-col items-center relative w-full"
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        {/* Crown for #1 */}
                                        {config.crown && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -20, scale: 0.3, rotateZ: -30 }}
                                                animate={{ opacity: 1, y: 0, scale: 1, rotateZ: 0 }}
                                                transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
                                                className="text-4xl sm:text-5xl mb-1"
                                            >
                                                <motion.span
                                                    animate={{ rotateY: [0, 15, -15, 0], scale: [1, 1.05, 1] }}
                                                    transition={{ duration: 4, repeat: Infinity }}
                                                    className="inline-block crown-glow"
                                                    style={{ transformStyle: 'preserve-3d' }}
                                                >
                                                    👑
                                                </motion.span>
                                            </motion.div>
                                        )}

                                        {/* Avatar + Info card */}
                                        <div className={`${card} border rounded-2xl p-4 sm:p-5 text-center w-full relative ${isMe ? 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-slate-950' : ''}`}>
                                            <div className="relative inline-block mb-3">
                                                <motion.div
                                                    whileHover={{ rotateY: 20, scale: 1.1 }}
                                                    style={{ transformStyle: 'preserve-3d' }}
                                                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${config.gradient} flex items-center justify-center text-3xl sm:text-4xl shadow-xl ${config.shadow}`}
                                                >
                                                    {leader.avatar}
                                                </motion.div>
                                                <div className={`absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white font-display font-extrabold text-xs shadow-md border-2 ${isDark ? 'border-slate-800' : 'border-white'}`}>
                                                    {displayIdx + 1}
                                                </div>
                                            </div>

                                            <p className={`font-bold text-sm mb-1 truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{leader.username}</p>

                                            <div className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${rb.bg} ${rb.color} ${rb.border} mb-2`}>
                                                {rb.emoji} {leader.rank}
                                            </div>

                                            <motion.div
                                                initial={{ rotateX: -60, opacity: 0 }}
                                                animate={{ rotateX: 0, opacity: 1 }}
                                                transition={{ delay: 0.5 + displayIdx * 0.15, type: 'spring' }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className={`text-lg sm:text-xl font-display font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}
                                            >
                                                {leader.xp.toLocaleString()}
                                                <span className={`text-xs ml-1 font-medium ${textMuted}`}>XP</span>
                                            </motion.div>

                                            <div className={`flex items-center justify-center gap-3 mt-2 text-xs ${textMuted}`}>
                                                <span className="flex items-center gap-1"><Code size={10} /> {leader.solvedProblems?.length || 0}</span>
                                                <span className="flex items-center gap-1 text-orange-500"><Flame size={10} /> {leader.streak}</span>
                                            </div>
                                        </div>

                                        {/* Podium bar with 3D */}
                                        <div
                                            className={`hidden sm:block w-full rounded-b-xl bg-gradient-to-b ${config.gradient} relative overflow-hidden`}
                                            style={{ height: config.height }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="text-white/30 font-display font-extrabold text-4xl sm:text-5xl">{config.label}</span>
                                            </div>
                                            {/* 3D shine sweep */}
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-[shine_3s_ease-in-out_infinite]" />
                                        </div>
                                    </motion.div>
                                </TiltCard>
                            );
                        })}
                    </div>

                    {/* ═══ Rest of leaderboard with 3D hover ═══ */}
                    <div className="space-y-2 mt-4 relative z-10">
                        {rest.map((leader, i) => {
                            const actualRank = i + 4;
                            const rb = rankBadge(leader.rank);
                            const isMe = leader.id === user?.id;
                            return (
                                <motion.div
                                    key={leader.id}
                                    initial={{ opacity: 0, x: -30, rotateY: -5 }}
                                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                    transition={{ delay: i * 0.03, type: 'spring', stiffness: 120 }}
                                    whileHover={{
                                        scale: 1.01,
                                        rotateX: -1,
                                        rotateY: 1,
                                        boxShadow: isDark ? '0 15px 40px rgba(0,0,0,0.3)' : '0 15px 40px rgba(0,0,0,0.08)',
                                    }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                    className={`${card} border rounded-2xl px-4 sm:px-5 py-4 flex items-center gap-3 sm:gap-4 ${isMe ? 'ring-2 ring-primary-500 ring-offset-1 dark:ring-offset-slate-950' : ''} group transition-all`}
                                >
                                    <span className={`text-sm font-display font-extrabold w-8 text-center ${actualRank <= 5 ? 'text-primary-500' : textMuted}`}>
                                        #{actualRank}
                                    </span>
                                    <motion.div
                                        whileHover={{ rotateY: 15, scale: 1.1 }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-xl shadow-md"
                                    >
                                        {leader.avatar}
                                    </motion.div>
                                    <div className="flex-1 min-w-0">
                                        <p className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'} ${isMe ? 'text-primary-600 dark:text-primary-400' : ''}`}>
                                            {leader.username} {isMe && <span className="text-xs bg-primary-500/20 text-primary-500 px-2 py-0.5 rounded-full ml-1">You</span>}
                                        </p>
                                        <p className={`text-xs ${textMuted}`}>Grade {leader.grade}</p>
                                    </div>
                                    <div className="hidden sm:flex items-center gap-4 text-xs">
                                        <span className={`flex items-center gap-1 ${textMuted}`}><Code size={12} /> {leader.solvedProblems?.length || 0}</span>
                                        <span className="flex items-center gap-1 text-orange-500"><Flame size={12} /> {leader.streak}</span>
                                    </div>
                                    <div className={`hidden sm:flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${rb.bg} ${rb.color} ${rb.border}`}>
                                        {rb.emoji} {leader.rank}
                                    </div>
                                    <div className="text-right">
                                        <p className={`font-display font-extrabold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{leader.xp.toLocaleString()}</p>
                                        <p className={`text-xs ${textMuted}`}>XP</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
