import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import { Search, ChevronRight, CheckCircle2, Lock, Code, Flame, Sparkles, Target } from 'lucide-react';
import { TiltCard, FloatingOrb, Floating3DShape, StarField } from '../components/3d/Scene3D';

interface Problem {
    id: string;
    title: string;
    difficulty: 'easy' | 'medium' | 'hard';
    grade: number[];
    topics: string[];
    languages: string[];
    xpReward: number;
}

const difficultyColors = {
    easy: { bg: 'bg-green-500/10', text: 'text-green-600 dark:text-green-400', dot: 'bg-green-500', border: 'border-green-500/20', glow: 'shadow-green-500/10' },
    medium: { bg: 'bg-yellow-500/10', text: 'text-yellow-600 dark:text-yellow-400', dot: 'bg-yellow-500', border: 'border-yellow-500/20', glow: 'shadow-yellow-500/10' },
    hard: { bg: 'bg-red-500/10', text: 'text-red-600 dark:text-red-400', dot: 'bg-red-500', border: 'border-red-500/20', glow: 'shadow-red-500/10' },
};

const languageEmojis: Record<string, string> = {
    python: '🐍', javascript: '⚡', java: '☕', cpp: '⚔️',
};

const allTopics = ['basics', 'math', 'strings', 'arrays', 'loops', 'conditionals', 'recursion', 'algorithms', 'dynamic-programming', 'hash-map', 'patterns', 'sorting', 'searching', 'stacks', 'logic', 'input-output', 'output'];

export default function Problems() {
    const { user, theme } = useAuthStore();
    const [problems, setProblems] = useState<Problem[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [difficulty, setDifficulty] = useState('');
    const [grade, setGrade] = useState('');
    const [language, setLanguage] = useState('');
    const [topic, setTopic] = useState('');
    const isDark = theme === 'dark';

    useEffect(() => {
        fetchProblems();
    }, [difficulty, grade, language, topic]);

    const fetchProblems = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (difficulty) params.set('difficulty', difficulty);
            if (grade) params.set('grade', grade);
            if (language) params.set('language', language);
            if (topic) params.set('topic', topic);
            const { data } = await api.get(`/problems?${params}`);
            setProblems(data);
        } finally {
            setLoading(false);
        }
    };

    const filtered = problems.filter(p =>
        !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.topics.some(t => t.includes(search.toLowerCase()))
    );

    const card = isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-white/80 border-gray-200/80 backdrop-blur-xl';
    const select = `flex-1 min-w-[150px] px-3 py-2.5 rounded-xl text-sm border font-medium ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-300 text-slate-900'} focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all cursor-pointer`;

    const solved = new Set(user?.solvedProblems || []);
    const easyCount = filtered.filter(p => p.difficulty === 'easy').length;
    const medCount = filtered.filter(p => p.difficulty === 'medium').length;
    const hardCount = filtered.filter(p => p.difficulty === 'hard').length;

    return (
        <div className="flex flex-col gap-8 sm:gap-10 relative">
            {/* Background 3D elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                <FloatingOrb size={200} color={isDark ? '#3b82f615' : '#3b82f608'} x="80%" y="15%" blur={60} />
                <FloatingOrb size={160} color={isDark ? '#22c55e10' : '#22c55e08'} x="10%" y="55%" blur={50} />
                <Floating3DShape shape="cube" size={30} color={isDark ? '#3b82f625' : '#3b82f612'} x="92%" y="20%" delay={0} />
                <Floating3DShape shape="ring" size={40} color={isDark ? '#22c55e20' : '#22c55e10'} x="5%" y="40%" delay={2} />
                {isDark && <StarField count={15} />}
            </div>

            {/* Header with 3D icon */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div>
                    <div className="flex items-center gap-3 mb-1 min-w-0">
                        <motion.div
                            whileHover={{ rotateY: 20, scale: 1.15 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25"
                        >
                            <Target size={20} className="text-white" />
                        </motion.div>
                        <h1 className={`font-display text-2xl sm:text-3xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            Problem Bank
                        </h1>
                    </div>
                    <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Sharpen your skills. Pick a challenge and start coding!
                    </p>
                </div>
                <div className="flex items-center gap-2 sm:justify-end">
                    <Sparkles size={14} className="text-yellow-500" />
                    <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {solved.size} of {filtered.length} completed
                    </span>
                </div>
            </div>

            {/* Summary chips with 3D hover */}
            <div className="flex flex-wrap gap-2.5 relative z-10">
                {[
                    { label: `${filtered.length} Total`, color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20' },
                    { label: `${easyCount} Easy`, color: 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20' },
                    { label: `${medCount} Medium`, color: 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20' },
                    { label: `${hardCount} Hard`, color: 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' },
                    { label: `${solved.size} Solved`, color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20' },
                ].map((c, i) => (
                    <motion.span
                        key={c.label}
                        whileHover={{ scale: 1.08, rotateX: -3, rotateY: 3, y: -2 }}
                        style={{ transformStyle: 'preserve-3d' }}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={`text-xs font-bold px-3.5 py-1.5 rounded-full border ${c.color} backdrop-blur-sm cursor-default`}
                    >
                        {c.label}
                    </motion.span>
                ))}
            </div>

            {/* Filters with 3D card */}
            <TiltCard intensity={4} className="rounded-2xl relative z-10">
                <div className={`${card} border rounded-2xl p-5`}>
                    <div className="flex flex-wrap gap-3 items-center">
                        {/* Search */}
                        <div className="relative flex-1 min-w-full sm:min-w-[260px]">
                            <Search size={16} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search problems..."
                                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm transition-all ${isDark ? 'bg-slate-700/60 border-slate-600 text-white placeholder-slate-500 focus:bg-slate-700' : 'bg-gray-50 border-gray-200 text-slate-900 placeholder-slate-400 focus:bg-white'} focus:outline-none focus:ring-2 focus:ring-primary-500`}
                            />
                        </div>

                        <select value={difficulty} onChange={e => setDifficulty(e.target.value)} className={select}>
                            <option value="">All Difficulties</option>
                            <option value="easy">🟢 Easy</option>
                            <option value="medium">🟡 Medium</option>
                            <option value="hard">🔴 Hard</option>
                        </select>

                        <select value={grade} onChange={e => setGrade(e.target.value)} className={select}>
                            <option value="">All Grades</option>
                            {Array.from({ length: 10 }, (_, i) => (
                                <option key={i + 3} value={i + 3}>Grade {i + 3}</option>
                            ))}
                        </select>

                        <select value={language} onChange={e => setLanguage(e.target.value)} className={select}>
                            <option value="">All Languages</option>
                            <option value="python">🐍 Python</option>
                            <option value="javascript">⚡ JavaScript</option>
                            <option value="java">☕ Java</option>
                            <option value="cpp">⚔️ C++</option>
                        </select>

                        <select value={topic} onChange={e => setTopic(e.target.value)} className={select}>
                            <option value="">All Topics</option>
                            {allTopics.map(t => <option key={t} value={t}>{t}</option>)}
                        </select>

                        {(difficulty || grade || language || topic || search) && (
                            <motion.button
                                onClick={() => { setDifficulty(''); setGrade(''); setLanguage(''); setTopic(''); setSearch(''); }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex-1 sm:flex-none text-xs font-semibold text-red-500 hover:text-red-700 px-3 py-2.5 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors border border-red-200 dark:border-red-900/30"
                            >
                                Clear All ✕
                            </motion.button>
                        )}
                    </div>
                </div>
            </TiltCard>

            {/* Problems List with 3D Effects */}
            {loading ? (
                <div className="space-y-3 relative z-10">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="h-20 rounded-2xl bg-gray-200 dark:bg-slate-700 animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-24 relative z-10">
                    <motion.div
                        animate={{ y: [0, -10, 0], rotateY: [0, 10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="text-7xl mb-5 inline-block"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        🔍
                    </motion.div>
                    <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>No problems found</h3>
                    <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Try adjusting your filters</p>
                </div>
            ) : (
                <div className="space-y-2.5 relative z-10">
                    {filtered.map((problem, i) => {
                        const isSolved = solved.has(problem.id);
                        const dc = difficultyColors[problem.difficulty];
                        const isLocked = user?.subscription === 'free' && problem.difficulty === 'hard' && i > 2;

                        return (
                            <motion.div
                                key={problem.id}
                                initial={{ opacity: 0, x: -20, rotateY: -3 }}
                                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                transition={{ delay: Math.min(i * 0.03, 0.5), type: 'spring', stiffness: 120 }}
                                whileHover={!isLocked ? {
                                    scale: 1.01,
                                    rotateX: -1,
                                    rotateY: 1,
                                    boxShadow: isDark ? '0 12px 35px rgba(0,0,0,0.3)' : '0 12px 35px rgba(0,0,0,0.08)',
                                } : undefined}
                                style={{ transformStyle: 'preserve-3d' }}
                                className={`${card} border rounded-2xl p-4 sm:p-5 transition-all duration-300 group ${isSolved ? 'opacity-75' : ''} ${!isLocked ? 'cursor-pointer' : 'opacity-60'}`}
                            >
                                <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                                    {/* 3D Status icon */}
                                    <div className="shrink-0">
                                        {isLocked ? (
                                            <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-slate-700 flex items-center justify-center">
                                                <Lock size={16} className="text-gray-400" />
                                            </div>
                                        ) : isSolved ? (
                                            <motion.div
                                                whileHover={{ rotateY: 15, scale: 1.1 }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className="w-10 h-10 rounded-xl bg-green-500/15 flex items-center justify-center"
                                            >
                                                <CheckCircle2 size={20} className="text-green-500" />
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                whileHover={{ rotateY: 15, scale: 1.1 }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className={`w-10 h-10 rounded-xl ${dc.bg} flex items-center justify-center border ${dc.border}`}
                                            >
                                                <Code size={16} className={dc.text} />
                                            </motion.div>
                                        )}
                                    </div>

                                    {/* Title & meta */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2.5 flex-wrap">
                                            <Link
                                                to={isLocked ? '#' : `/problems/${problem.id}`}
                                                className={`font-semibold text-[15px] leading-snug hover:text-primary-600 dark:hover:text-primary-400 transition-colors ${isDark ? 'text-white' : 'text-slate-900'} ${isSolved ? 'line-through opacity-70' : ''}`}
                                            >
                                                {problem.title}
                                            </Link>
                                            {isLocked && <span className="text-[10px] bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold px-2 py-0.5 rounded-full">PRO</span>}
                                        </div>
                                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                                            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${dc.bg} ${dc.text} ${dc.border}`}>
                                                {problem.difficulty}
                                            </span>
                                            {problem.topics.slice(0, 3).map(t => (
                                                <span key={t} className={`text-[11px] px-2 py-0.5 rounded-full ${isDark ? 'bg-slate-700/80 text-slate-400' : 'bg-gray-100 text-slate-500'}`}>
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Languages with 3D hover */}
                                    <div className="hidden sm:flex items-center gap-1.5">
                                        {problem.languages.map(lang => (
                                            <motion.span
                                                key={lang}
                                                title={lang}
                                                whileHover={{ scale: 1.3, rotateY: 15, z: 10 }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className="text-lg cursor-default"
                                            >
                                                {languageEmojis[lang] || '📝'}
                                            </motion.span>
                                        ))}
                                    </div>

                                    {/* XP with glow */}
                                    <div className="shrink-0 text-right hidden sm:block">
                                        <motion.span
                                            whileHover={{ scale: 1.1, boxShadow: '0 4px 15px rgba(245,158,11,0.3)' }}
                                            className="text-xs font-bold bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm"
                                        >
                                            <Flame size={11} />
                                            +{problem.xpReward} XP
                                        </motion.span>
                                    </div>

                                    {/* Arrow */}
                                    {!isLocked && (
                                        <Link to={`/problems/${problem.id}`} className="shrink-0 mt-2 sm:mt-0 text-slate-300 dark:text-slate-600 group-hover:text-primary-500 group-hover:translate-x-1 transition-all">
                                            <ChevronRight size={20} />
                                        </Link>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
