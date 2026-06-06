import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { Play, Search, Clock, Star, Monitor, Award, Gamepad2, Sparkles, Zap, Code2 } from 'lucide-react';

interface Tutorial {
    id: string;
    title: string;
    description: string;
    duration: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: string;
    thumbnail: string;
    instructor: string;
    xp: number;
    views: number;
    rating: number;
    tags: string[];
    videoUrl: string;
}

const tutorials: Tutorial[] = [
    {
        id: '1', title: 'Python Basics — Variables & Data Types',
        description: 'Learn the fundamentals of Python programming, including variables, strings, integers, and basic operations. Perfect for absolute beginners!',
        duration: '12 min', level: 'Beginner', category: 'Python', thumbnail: '🐍',
        instructor: 'Ms. Priya', xp: 30, views: 2340, rating: 4.9,
        tags: ['Python', 'Variables', 'Data Types'],
        videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
    },
    {
        id: '2', title: 'JavaScript — DOM Manipulation',
        description: 'Discover how to interact with HTML elements using JavaScript. Learn querySelector, event listeners, and dynamic content creation.',
        duration: '18 min', level: 'Intermediate', category: 'JavaScript', thumbnail: '⚡',
        instructor: 'Mr. Alex', xp: 50, views: 1890, rating: 4.8,
        tags: ['JavaScript', 'DOM', 'Events'],
        videoUrl: 'https://www.youtube.com/embed/y17RuWkWdn8',
    },
    {
        id: '3', title: 'Understanding Algorithms — Sorting',
        description: 'Visual explanation of Bubble Sort, Selection Sort, and Merge Sort. Understand time complexity with fun animations.',
        duration: '22 min', level: 'Intermediate', category: 'Algorithms', thumbnail: '🧠',
        instructor: 'Dr. Sarah', xp: 60, views: 3100, rating: 4.9,
        tags: ['Algorithms', 'Sorting', 'Big O'],
        videoUrl: 'https://www.youtube.com/embed/g_xesqdQqvA',
    },
    {
        id: '4', title: 'Build Your First Game in Scratch',
        description: 'Create a simple catch game using Scratch blocks. Learn sprites, events, loops, and score tracking in a fun visual environment.',
        duration: '15 min', level: 'Beginner', category: 'Scratch', thumbnail: '🧩',
        instructor: 'Ms. Tanvi', xp: 25, views: 4200, rating: 5.0,
        tags: ['Scratch', 'Game Dev', 'Blocks'],
        videoUrl: 'https://www.youtube.com/embed/VIpmkeqJmKA',
    },
    {
        id: '5', title: 'Java — Object-Oriented Programming',
        description: 'Master classes, objects, inheritance, and polymorphism in Java. Build a mini project step by step.',
        duration: '25 min', level: 'Advanced', category: 'Java', thumbnail: '☕',
        instructor: 'Mr. Ravi', xp: 80, views: 1560, rating: 4.7,
        tags: ['Java', 'OOP', 'Classes'],
        videoUrl: 'https://www.youtube.com/embed/GoXwIVyNvX0',
    },
    {
        id: '6', title: 'C++ — Arrays & Loops Deep Dive',
        description: 'Complete guide to arrays, for loops, while loops, and common patterns in competitive programming with C++.',
        duration: '20 min', level: 'Intermediate', category: 'C++', thumbnail: '⚔️',
        instructor: 'Dr. Kim', xp: 55, views: 980, rating: 4.8,
        tags: ['C++', 'Arrays', 'Loops'],
        videoUrl: 'https://www.youtube.com/embed/zuegQmMdy8M',
    },
    {
        id: '7', title: 'How to Win Hackathons — Pro Tips',
        description: 'Strategies from past hackathon champions. Time management, debugging tips, and common pitfalls to avoid.',
        duration: '14 min', level: 'Beginner', category: 'Hackathon', thumbnail: '🏆',
        instructor: 'Coach Marcus', xp: 40, views: 5600, rating: 4.9,
        tags: ['Hackathon', 'Tips', 'Strategy'],
        videoUrl: 'https://www.youtube.com/embed/RJd_Nh7CnRo',
    },
    {
        id: '8', title: 'Debugging Like a Pro',
        description: 'Learn the art of debugging. Use print statements, breakpoints, and logical thinking to squash bugs fast.',
        duration: '16 min', level: 'Beginner', category: 'Skills', thumbnail: '🐛',
        instructor: 'Ms. Chen', xp: 35, views: 3400, rating: 4.8,
        tags: ['Debugging', 'Problem Solving', 'Tips'],
        videoUrl: 'https://www.youtube.com/embed/Jz8Sx1XYb04',
    },
];

const allCategories = ['All', ...new Set(tutorials.map(t => t.category))];
const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const levelColors: Record<string, string> = {
    Beginner: 'bg-green-500/10 text-green-500 border-green-500/20',
    Intermediate: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    Advanced: 'bg-red-500/10 text-red-500 border-red-500/20',
};

export default function Tutorials() {
    const { theme } = useAuthStore();
    const isDark = theme === 'dark';
    const [search, setSearch] = useState('');
    const [cat, setCat] = useState('All');
    const [level, setLevel] = useState('All');
    const [activeVideo, setActiveVideo] = useState<Tutorial | null>(null);
    const [completed, setCompleted] = useState<Set<string>>(() => {
        const saved = localStorage.getItem('kidscode-completed-tutorials');
        return saved ? new Set(JSON.parse(saved)) : new Set();
    });

    const markComplete = (id: string) => {
        const updated = new Set(completed);
        if (updated.has(id)) updated.delete(id);
        else updated.add(id);
        setCompleted(updated);
        localStorage.setItem('kidscode-completed-tutorials', JSON.stringify([...updated]));
    };

    const filtered = tutorials.filter(t => {
        const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
        const matchCat = cat === 'All' || t.category === cat;
        const matchLevel = level === 'All' || t.level === level;
        return matchSearch && matchCat && matchLevel;
    });

    const card = isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-white/80 border-gray-200/80 backdrop-blur-xl';
    const progressPct = tutorials.length > 0 ? Math.round((completed.size / tutorials.length) * 100) : 0;

    return (
        <div className="flex flex-col gap-10">
            {/* 3D Gamified Hero Section */}
            <div className="relative rounded-3xl overflow-hidden glass-card border border-white/20 dark:border-slate-700/50 p-8 sm:p-12 perspective-1200 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 mt-4">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    <div className="flex-1 space-y-5 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
                            <Sparkles size={14} className="text-indigo-500" /> Daily Coding Quests
                        </div>
                        <h2 className={`font-display text-4xl sm:text-5xl lg:text-6xl font-black ${isDark ? 'text-white' : 'text-slate-900'} leading-tight`}>
                            Level Up Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-purple-500 to-blue-500">Coding Skills</span>
                        </h2>
                        <p className={`text-base sm:text-lg ${isDark ? 'text-slate-300' : 'text-slate-600'} max-w-xl mx-auto md:mx-0`}>
                            Watch interactive tutorials, unlock hidden achievements, and earn XP. Are you ready to become a master coder?
                        </p>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-500 to-purple-500 text-white font-bold shadow-lg shadow-red-500/30 hover:scale-105 transition-transform btn-glow flex items-center gap-2">
                                <Gamepad2 size={20} /> Start Quest
                            </button>
                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                                <Zap size={16} className="text-yellow-500" /> Earn up to 500 XP today
                            </div>
                        </div>
                    </div>

                    {/* 3D Animated Object */}
                    <div className="w-56 h-56 sm:w-72 sm:h-72 relative preserve-3d float-3d perspective-800 shrink-0 mt-8 md:mt-0">
                        <div className="absolute inset-0 bg-gradient-to-br from-red-500 via-purple-500 to-blue-500 rounded-3xl glow-3d transform rotate-12 flex items-center justify-center opacity-90 border-4 border-white/20 depth-shadow">
                            <div className="transform -rotate-12 text-white relative">
                                <Monitor size={100} className="drop-shadow-2xl" strokeWidth={1.5} />
                                <Code2 size={48} className="absolute -bottom-6 -right-6 text-yellow-300 drop-shadow-xl float-animate" />
                                <Gamepad2 size={40} className="absolute -top-6 -left-6 text-green-300 drop-shadow-xl fire-animate" />
                            </div>
                        </div>
                        
                        {/* Floating particles around the 3D object */}
                        <div className="absolute top-10 -left-10 w-4 h-4 bg-yellow-400 rounded-full particle" style={{animationDelay: '0s'}}></div>
                        <div className="absolute bottom-10 -right-10 w-6 h-6 bg-pink-400 rounded-full particle" style={{animationDelay: '1s'}}></div>
                        <div className="absolute -top-5 right-10 w-3 h-3 bg-cyan-400 rounded-full particle" style={{animationDelay: '2s'}}></div>
                    </div>
                </div>
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg shadow-red-500/25">
                        <Monitor size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className={`font-display text-2xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>Video Tutorials</h1>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {tutorials.length} lessons · Learn at your own pace!
                        </p>
                    </div>
                </div>

                {/* Progress */}
                <div className={`${card} border rounded-xl px-4 py-3 flex items-center gap-3`}>
                    <Award size={18} className="text-yellow-500 shrink-0" />
                    <div className="flex-1 min-w-[120px]">
                        <div className="flex justify-between text-xs mb-1">
                            <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Progress</span>
                            <span className="font-semibold text-primary-500">{completed.size}/{tutorials.length}</span>
                        </div>
                        <div className={`h-2 rounded-full ${isDark ? 'bg-slate-700' : 'bg-gray-200'}`}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPct}%` }}
                                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Search & Filter */}
            <div className={`${card} border rounded-2xl p-4`}>
                <div className="flex flex-wrap gap-3 items-center">
                    <div className="relative flex-1 min-w-[200px]">
                        <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search tutorials..."
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm ${isDark ? 'bg-slate-700/60 border-slate-600 text-white placeholder-slate-500' : 'bg-gray-50 border-gray-200 text-slate-900 placeholder-slate-400'} focus:outline-none focus:ring-2 focus:ring-red-500`}
                        />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {allCategories.map(c => (
                            <button
                                key={c}
                                onClick={() => setCat(c)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${cat === c ? 'bg-red-500 text-white' : isDark ? 'bg-slate-700 text-slate-400 hover:bg-slate-600' : 'bg-gray-100 text-slate-500 hover:bg-gray-200'}`}
                            >{c}</button>
                        ))}
                    </div>
                    <div className="flex gap-1.5">
                        {levels.map(l => (
                            <button
                                key={l}
                                onClick={() => setLevel(l)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${level === l ? 'bg-red-500 text-white' : isDark ? 'bg-slate-700 text-slate-400 hover:bg-slate-600' : 'bg-gray-100 text-slate-500 hover:bg-gray-200'}`}
                            >{l}</button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {activeVideo && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
                        onClick={() => setActiveVideo(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={e => e.stopPropagation()}
                            className={`w-full max-w-4xl ${card} border rounded-2xl overflow-hidden shadow-2xl`}
                        >
                            {/* Video player */}
                            <div className="aspect-video bg-black relative">
                                <iframe
                                    src={activeVideo.videoUrl + '?autoplay=1'}
                                    title={activeVideo.title}
                                    allow="autoplay; encrypted-media"
                                    allowFullScreen
                                    className="w-full h-full"
                                />
                            </div>
                            {/* Info */}
                            <div className="p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className={`font-display font-bold text-lg ${isDark ? 'text-white' : 'text-slate-900'}`}>{activeVideo.title}</h3>
                                        <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{activeVideo.description}</p>
                                    </div>
                                    <button
                                        onClick={() => setActiveVideo(null)}
                                        className={`p-2 rounded-xl shrink-0 ${isDark ? 'hover:bg-slate-700 text-slate-400' : 'hover:bg-gray-100 text-slate-500'}`}
                                    >✕</button>
                                </div>
                                <div className="flex items-center gap-4 mt-4">
                                    <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${levelColors[activeVideo.level]}`}>{activeVideo.level}</span>
                                    <span className={`text-xs flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}><Clock size={12} /> {activeVideo.duration}</span>
                                    <span className={`text-xs flex items-center gap-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}><Star size={12} className="text-yellow-500 fill-yellow-500" /> {activeVideo.rating}</span>
                                    <span className="text-xs text-primary-500 font-bold">+{activeVideo.xp} XP</span>
                                    <button
                                        onClick={() => markComplete(activeVideo.id)}
                                        className={`ml-auto text-xs font-bold px-4 py-2 rounded-xl transition-all ${completed.has(activeVideo.id) ? 'bg-green-500 text-white' : 'bg-gradient-to-r from-primary-500 to-accent-500 text-white'}`}
                                    >
                                        {completed.has(activeVideo.id) ? '✅ Completed' : 'Mark Complete'}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tutorials Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((t, i) => {
                    const isComplete = completed.has(t.id);
                    return (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ y: -4 }}
                            onClick={() => setActiveVideo(t)}
                            className={`${card} border rounded-2xl overflow-hidden cursor-pointer group hover-lift-3d ${isComplete ? 'ring-2 ring-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.3)]' : ''}`}
                        >
                            {/* Thumbnail */}
                            <div className={`h-32 flex items-center justify-center relative ${isDark ? 'bg-slate-700/50' : 'bg-gray-100'}`}>
                                <span className="text-5xl">{t.thumbnail}</span>
                                {/* Play overlay */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileHover={{ scale: 1.1 }}
                                        className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                                    >
                                        <Play size={20} fill="white" />
                                    </motion.div>
                                </div>
                                {/* Complete badge */}
                                {isComplete && (
                                    <div className="absolute top-2 right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                        ✅ Done
                                    </div>
                                )}
                                {/* XP badge */}
                                <div className="absolute top-2 left-2 bg-primary-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                    +{t.xp} XP
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-4">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold ${levelColors[t.level]}`}>{t.level}</span>
                                    <span className={`text-[10px] flex items-center gap-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                                        <Clock size={10} /> {t.duration}
                                    </span>
                                </div>
                                <h3 className={`font-semibold text-sm leading-snug mb-1 line-clamp-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{t.title}</h3>
                                <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>by {t.instructor}</p>
                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center gap-1">
                                        <Star size={12} className="text-yellow-500 fill-yellow-500" />
                                        <span className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t.rating}</span>
                                    </div>
                                    <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{t.views.toLocaleString()} views</span>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className={`${card} border rounded-2xl p-16 text-center`}>
                    <div className="text-6xl mb-4">🎬</div>
                    <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>No tutorials found</p>
                    <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-1`}>Try adjusting your search or filters</p>
                </div>
            )}
        </div>
    );
}
