import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import { Clock, Users, ChevronRight, Calendar, Zap, AlarmClock, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { TiltCard, FloatingOrb, Floating3DShape, StarField, AnimatedCounter } from '../components/3d/Scene3D';

function useCountdown(targetDate: string) {
    const [remaining, setRemaining] = useState('');
    useEffect(() => {
        const tick = () => {
            const diff = new Date(targetDate).getTime() - Date.now();
            if (diff <= 0) { setRemaining('Started!'); return; }
            const h = Math.floor(diff / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            setRemaining(`${h}h ${m}m ${s}s`);
        };
        tick();
        const interval = setInterval(tick, 1000);
        return () => clearInterval(interval);
    }, [targetDate]);
    return remaining;
}

function HackathonCard({ hack, onRegister, userId, theme }: any) {
    const isDark = theme === 'dark';
    const now = new Date();
    const start = new Date(hack.startTime);
    const end = new Date(hack.endTime);
    const status = start > now ? 'upcoming' : end < now ? 'ended' : 'active';
    const countdown = useCountdown(status === 'upcoming' ? hack.startTime : hack.endTime);
    const isRegistered = hack.participants?.includes(userId);

    const statusColors = {
        upcoming: { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-500' },
        active: { bg: 'bg-green-500/10', text: 'text-green-400', dot: 'bg-green-500 animate-pulse' },
        ended: { bg: 'bg-gray-500/10', text: 'text-gray-400', dot: 'bg-gray-400' },
    };
    const sc = statusColors[status];
    const card = isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-white/80 border-gray-200/80 backdrop-blur-xl';

    return (
        <TiltCard intensity={8} className="rounded-2xl h-full">
            <motion.div
                initial={{ opacity: 0, y: 30, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className={`${card} border rounded-2xl p-5 sm:p-6 h-full relative overflow-hidden`}
            >
                {/* Subtle 3D accent */}
                {status === 'active' && (
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-green-500/5 rounded-full blur-2xl" />
                )}

                <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                            <div className={`w-2 h-2 rounded-full ${sc.dot}`} />
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${sc.bg} ${sc.text} capitalize`}>{status}</span>
                            {hack.isPremium && <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-yellow-500/10 text-yellow-400">⭐ Premium</span>}
                        </div>
                        <h3 className={`font-display text-lg font-bold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>{hack.title}</h3>
                        <p className={`text-sm mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{hack.description}</p>
                    </div>
                    <motion.div
                        animate={{ rotateY: [0, 360] }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                        className="text-4xl shrink-0"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        🏆
                    </motion.div>
                </div>

                {/* Info grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
                    <div className={`flex items-center gap-2 min-w-0 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Calendar size={14} />
                        <span className="truncate">{start.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                    </div>
                    <div className={`flex items-center gap-2 min-w-0 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Users size={14} />
                        <span className="truncate">{hack.participantCount} participants</span>
                    </div>
                    <div className={`flex items-center gap-2 min-w-0 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        <Clock size={14} />
                        <span className="truncate">{hack.problems?.length || 0} problems</span>
                    </div>
                </div>

                {/* Countdown with 3D flip effect */}
                {status !== 'ended' && (
                    <motion.div
                        whileHover={{ scale: 1.02, rotateX: -2 }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className={`flex items-center gap-2 p-3 rounded-xl mb-4 ${status === 'active' ? 'bg-green-500/10' : 'bg-blue-500/10'}`}
                    >
                        <AlarmClock size={16} className={status === 'active' ? 'text-green-400' : 'text-blue-400'} />
                        <span className={`text-sm font-semibold ${status === 'active' ? 'text-green-400' : 'text-blue-400'}`}>
                            {status === 'active' ? 'Ends in: ' : 'Starts in: '}
                            <AnimatedCounter value={countdown} className="inline font-display font-extrabold" />
                        </span>
                    </motion.div>
                )}

                {/* Leaderboard preview */}
                {hack.leaderboard?.length > 0 && (
                    <div className="mb-4">
                        <p className={`text-xs font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Top Coders:</p>
                        <div className="space-y-1.5">
                            {hack.leaderboard.slice(0, 3).map((entry: any, i: number) => (
                                <div key={i} className="flex items-center gap-2 text-sm">
                                    <span>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                                    <span className={`font-medium flex-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{entry.username || `User ${i + 1}`}</span>
                                    <span className={`text-xs font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>{entry.score} pts</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Action button with 3D */}
                {status === 'ended' ? (
                    <button disabled className="w-full py-2.5 rounded-xl text-sm font-semibold bg-gray-500/10 text-gray-500 cursor-not-allowed">
                        Contest Ended
                    </button>
                ) : isRegistered ? (
                    <div className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold bg-green-500/10 text-green-400">
                        <CheckCircle2 size={16} />
                        Registered ✓
                    </div>
                ) : (
                    <motion.button
                        onClick={() => onRegister(hack.id)}
                        whileHover={{ scale: 1.03, rotateX: -2, boxShadow: '0 12px 30px rgba(99,102,241,0.25)' }}
                        whileTap={{ scale: 0.97 }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold py-2.5 rounded-xl text-sm"
                    >
                        <Zap size={16} />
                        {status === 'active' ? 'Join Now!' : 'Register for Contest'}
                        <ChevronRight size={16} />
                    </motion.button>
                )}
            </motion.div>
        </TiltCard>
    );
}

export default function Hackathons() {
    const { user, theme } = useAuthStore();
    const [hackathons, setHackathons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const isDark = theme === 'dark';

    useEffect(() => {
        const fetch = async () => {
            try {
                const { data } = await api.get('/hackathons');
                setHackathons(data);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    const handleRegister = async (hackId: string) => {
        try {
            await api.post(`/hackathons/${hackId}/register`);
            toast.success('🎉 Registered successfully! Good luck!');
            setHackathons(prev => prev.map(h =>
                h.id === hackId ? { ...h, participants: [...h.participants, user?.id], participantCount: h.participantCount + 1 } : h
            ));
        } catch (e: any) {
            toast.error(e.response?.data?.error || 'Registration failed');
        }
    };

    const upcoming = hackathons.filter(h => h.status === 'upcoming');
    const active = hackathons.filter(h => h.status === 'active');
    const ended = hackathons.filter(h => h.status === 'ended');

    return (
        <div className="flex flex-col gap-8 sm:gap-10 relative">
            {/* Background 3D */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                <FloatingOrb size={200} color={isDark ? '#f59e0b15' : '#f59e0b08'} x="75%" y="15%" blur={60} />
                <FloatingOrb size={160} color={isDark ? '#8b5cf610' : '#8b5cf608'} x="10%" y="55%" blur={50} />
                <Floating3DShape shape="diamond" size={30} color={isDark ? '#f59e0b25' : '#f59e0b12'} x="85%" y="25%" delay={0} />
                <Floating3DShape shape="cube" size={35} color={isDark ? '#8b5cf620' : '#8b5cf610'} x="5%" y="70%" delay={2} />
                {isDark && <StarField count={15} />}
            </div>

            {/* Header */}
            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-1 min-w-0">
                    <motion.span
                        animate={{ rotateY: [0, 360] }}
                        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                        className="text-3xl inline-block"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        🏆
                    </motion.span>
                    <h1 className={`font-display text-2xl sm:text-3xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>Hackathons</h1>
                </div>
                <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Weekend coding contests every Saturday & Sunday. Compete, win, and earn certificates!
                </p>
            </div>

            {/* Hero stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                {[
                    { label: 'Active Now', value: active.length, icon: '🔴', color: 'from-green-500 to-teal-500' },
                    { label: 'Upcoming', value: upcoming.length, icon: '⏰', color: 'from-blue-500 to-cyan-500' },
                    { label: 'Completed', value: ended.length, icon: '✅', color: 'from-purple-500 to-pink-500' },
                ].map((s, i) => (
                    <TiltCard key={s.label} intensity={12} className="rounded-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20, rotateX: 10 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            transition={{ delay: i * 0.1, type: 'spring' }}
                            className={`bg-gradient-to-br ${s.color} rounded-2xl p-4 text-white text-center relative overflow-hidden`}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                            <motion.div
                                animate={{ y: [0, -5, 0], rotateY: [0, 10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                                className="text-3xl mb-1 relative"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {s.icon}
                            </motion.div>
                            <div className="font-display text-2xl font-extrabold relative">
                                <AnimatedCounter value={String(s.value)} />
                            </div>
                            <div className="text-white/70 text-xs font-medium relative">{s.label}</div>
                        </motion.div>
                    </TiltCard>
                ))}
            </div>

            {/* How hackathons work — 3D banner */}
            <TiltCard intensity={5} className="rounded-2xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-2xl p-6 border relative overflow-hidden ${isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-gradient-to-br from-primary-50/80 to-accent-50/80 border-primary-200/50 backdrop-blur-xl'}`}
                >
                    <div className={`absolute inset-0 mesh-gradient ${isDark ? 'opacity-20' : 'opacity-30'}`} />
                    <div className="relative">
                        <h3 className={`font-display text-lg font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>🎮 How Hackathons Work</h3>
                        <div className="grid sm:grid-cols-4 gap-4">
                            {[
                                { icon: '📝', text: 'Register before the contest starts' },
                                { icon: '⏱️', text: 'Solve problems before time runs out' },
                                { icon: '🏆', text: 'Rank based on score & speed' },
                                { icon: '🎓', text: 'Top 3 get certificates!' },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="text-center"
                                >
                                    <motion.div
                                        animate={{ y: [0, -6, 0] }}
                                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                                        className="text-3xl mb-2 inline-block"
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        {item.icon}
                                    </motion.div>
                                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{item.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </TiltCard>

            {/* Active Hackathons */}
            {active.length > 0 && (
                <div className="relative z-10">
                    <h2 className={`font-display text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Live Now
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-6">
                        {active.map(h => <HackathonCard key={h.id} hack={h} onRegister={handleRegister} userId={user?.id} theme={theme} />)}
                    </div>
                </div>
            )}

            {/* Upcoming */}
            {upcoming.length > 0 && (
                <div className="relative z-10">
                    <h2 className={`font-display text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>📅 Upcoming Contests</h2>
                    <div className="grid lg:grid-cols-2 gap-6">
                        {upcoming.map(h => <HackathonCard key={h.id} hack={h} onRegister={handleRegister} userId={user?.id} theme={theme} />)}
                    </div>
                </div>
            )}

            {/* Past */}
            {ended.length > 0 && (
                <div className="relative z-10">
                    <h2 className={`font-display text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>📜 Past Contests</h2>
                    <div className="grid lg:grid-cols-2 gap-6">
                        {ended.map(h => <HackathonCard key={h.id} hack={h} onRegister={handleRegister} userId={user?.id} theme={theme} />)}
                    </div>
                </div>
            )}

            {loading && (
                <div className="grid lg:grid-cols-2 gap-6 relative z-10">
                    {[...Array(4)].map((_, i) => (<div key={i} className="h-64 rounded-2xl bg-gray-200 dark:bg-slate-700 animate-pulse" />))}
                </div>
            )}
        </div>
    );
}
