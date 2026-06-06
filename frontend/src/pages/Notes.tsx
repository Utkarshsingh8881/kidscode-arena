import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { Plus, Search, Trash2, Save, X, BookOpen, FileText, Clock, Pencil } from 'lucide-react';
import toast from 'react-hot-toast';

interface Note {
    id: string;
    title: string;
    content: string;
    category: string;
    createdAt: string;
    updatedAt: string;
}

const categories = [
    { value: 'general', label: '📝 General', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
    { value: 'python', label: '🐍 Python', color: 'bg-green-500/10 text-green-500 border-green-500/20' },
    { value: 'javascript', label: '⚡ JavaScript', color: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
    { value: 'java', label: '☕ Java', color: 'bg-orange-500/10 text-orange-500 border-orange-500/20' },
    { value: 'algorithms', label: '🧠 Algorithms', color: 'bg-purple-500/10 text-purple-500 border-purple-500/20' },
    { value: 'tips', label: '💡 Tips & Tricks', color: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20' },
    { value: 'hackathon', label: '🏆 Hackathon Prep', color: 'bg-red-500/10 text-red-500 border-red-500/20' },
];

const STORAGE_KEY = 'kidscode-notes';

export default function Notes() {
    const { theme } = useAuthStore();
    const isDark = theme === 'dark';
    const [notes, setNotes] = useState<Note[]>([]);
    const [activeNote, setActiveNote] = useState<Note | null>(null);
    const [search, setSearch] = useState('');
    const [filterCat, setFilterCat] = useState('');
    const [isEditing, setIsEditing] = useState(false);

    // Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            setNotes(JSON.parse(saved));
        } else {
            // Default example notes
            const defaults: Note[] = [
                {
                    id: '1', title: 'Python: For Loop Syntax',
                    content: '# For Loop in Python\n\n```python\nfor i in range(10):\n    print(i)\n```\n\n**Key points:**\n- range(n) goes from 0 to n-1\n- Use range(start, stop, step) for custom ranges\n- Can iterate over lists, strings, dicts',
                    category: 'python', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
                },
                {
                    id: '2', title: 'Big O Cheatsheet',
                    content: '# Big O Notation\n\n- O(1) — Constant time\n- O(log n) — Binary search\n- O(n) — Linear search\n- O(n log n) — Merge sort\n- O(n²) — Bubble sort\n- O(2^n) — Recursive fibonacci\n\n**Remember:** Always aim for the lowest complexity!',
                    category: 'algorithms', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
                },
                {
                    id: '3', title: 'Hackathon Strategies',
                    content: '# Winning Hackathon Tips\n\n1. Read ALL problems first\n2. Start with easiest problem\n3. Test edge cases\n4. Don\'t spend too long on one problem\n5. Check time remaining often',
                    category: 'hackathon', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
                },
            ];
            setNotes(defaults);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
        }
    }, []);

    const saveNotes = (updated: Note[]) => {
        setNotes(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    const createNote = () => {
        const newNote: Note = {
            id: Date.now().toString(),
            title: 'Untitled Note',
            content: '',
            category: 'general',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        const updated = [newNote, ...notes];
        saveNotes(updated);
        setActiveNote(newNote);
        setIsEditing(true);
    };

    const updateNote = (field: string, value: string) => {
        if (!activeNote) return;
        const updatedNote = { ...activeNote, [field]: value, updatedAt: new Date().toISOString() };
        setActiveNote(updatedNote);
        const updated = notes.map(n => n.id === updatedNote.id ? updatedNote : n);
        saveNotes(updated);
    };

    const deleteNote = (id: string) => {
        const updated = notes.filter(n => n.id !== id);
        saveNotes(updated);
        if (activeNote?.id === id) {
            setActiveNote(null);
            setIsEditing(false);
        }
        toast.success('Note deleted');
    };

    const filtered = notes.filter(n => {
        const matchSearch = !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.content.toLowerCase().includes(search.toLowerCase());
        const matchCat = !filterCat || n.category === filterCat;
        return matchSearch && matchCat;
    });

    const getCategoryInfo = (cat: string) => categories.find(c => c.value === cat) || categories[0];

    const card = isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-white/80 border-gray-200/80 backdrop-blur-xl';

    return (
        <div className="flex flex-col gap-10">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
                        <BookOpen size={20} className="text-white" />
                    </div>
                    <div>
                        <h1 className={`font-display text-2xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>My Notes</h1>
                        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                            {notes.length} notes · Jot down what you learn!
                        </p>
                    </div>
                </div>
                <motion.button
                    onClick={createNote}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-amber-500/20 text-sm"
                >
                    <Plus size={16} /> New Note
                </motion.button>
            </div>

            {/* Search & Filter */}
            <div className={`${card} border rounded-2xl p-6`}>
                <div className="flex flex-wrap gap-3 items-center">
                    <div className="relative flex-1 min-w-[200px]">
                        <Search size={16} className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Search notes..."
                            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-sm ${isDark ? 'bg-slate-700/60 border-slate-600 text-white placeholder-slate-500' : 'bg-gray-50 border-gray-200 text-slate-900 placeholder-slate-400'} focus:outline-none focus:ring-2 focus:ring-amber-500`}
                        />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        <button
                            onClick={() => setFilterCat('')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${!filterCat ? 'bg-amber-500 text-white' : isDark ? 'bg-slate-700 text-slate-400 hover:bg-slate-600' : 'bg-gray-100 text-slate-500 hover:bg-gray-200'}`}
                        >All</button>
                        {categories.map(c => (
                            <button
                                key={c.value}
                                onClick={() => setFilterCat(c.value === filterCat ? '' : c.value)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filterCat === c.value ? 'bg-amber-500 text-white' : isDark ? 'bg-slate-700 text-slate-400 hover:bg-slate-600' : 'bg-gray-100 text-slate-500 hover:bg-gray-200'}`}
                            >{c.label}</button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Notes Grid + Editor */}
            <div className="grid lg:grid-cols-5 gap-6">
                {/* Notes List */}
                <div className="lg:col-span-2 space-y-2">
                    {filtered.length === 0 ? (
                        <div className={`${card} border rounded-2xl p-12 text-center`}>
                            <div className="text-5xl mb-4">📝</div>
                            <p className={`font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>No notes yet</p>
                            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-1`}>Click "New Note" to start!</p>
                        </div>
                    ) : (
                        filtered.map((note, i) => {
                            const cat = getCategoryInfo(note.category);
                            const isActive = activeNote?.id === note.id;
                            return (
                                <motion.div
                                    key={note.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                    onClick={() => { setActiveNote(note); setIsEditing(false); }}
                                    className={`${card} border rounded-xl p-4 cursor-pointer transition-all group ${isActive ? 'ring-2 ring-amber-500 border-amber-500/30' : 'hover:border-amber-500/20'}`}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1 min-w-0">
                                            <h3 className={`font-semibold text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{note.title}</h3>
                                            <p className={`text-xs mt-1 line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                                {note.content.substring(0, 100).replace(/[#*`]/g, '') || 'Empty note...'}
                                            </p>
                                        </div>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
                                            className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-500/10 transition-all"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cat.color}`}>{cat.label}</span>
                                        <span className={`text-[10px] ${isDark ? 'text-slate-600' : 'text-slate-400'} flex items-center gap-1`}>
                                            <Clock size={10} />
                                            {new Date(note.updatedAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </div>

                {/* Note Editor */}
                <div className="lg:col-span-3">
                    <AnimatePresence mode="wait">
                        {activeNote ? (
                            <motion.div
                                key={activeNote.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className={`${card} border rounded-2xl overflow-hidden`}
                            >
                                {/* Editor header */}
                                <div className={`p-4 border-b flex items-center justify-between ${isDark ? 'border-slate-700 bg-slate-800/40' : 'border-gray-100 bg-gray-50'}`}>
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <FileText size={16} className="text-amber-500 shrink-0" />
                                        {isEditing ? (
                                            <input
                                                value={activeNote.title}
                                                onChange={e => updateNote('title', e.target.value)}
                                                className={`font-semibold text-sm flex-1 bg-transparent border-none outline-none ${isDark ? 'text-white' : 'text-slate-900'}`}
                                                autoFocus
                                            />
                                        ) : (
                                            <h2 className={`font-semibold text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>{activeNote.title}</h2>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <select
                                            value={activeNote.category}
                                            onChange={e => updateNote('category', e.target.value)}
                                            className={`text-xs px-2 py-1 rounded-lg border ${isDark ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-gray-200 text-slate-600'}`}
                                        >
                                            {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                                        </select>
                                        <button
                                            onClick={() => setIsEditing(!isEditing)}
                                            className={`p-1.5 rounded-lg ${isEditing ? 'bg-amber-500 text-white' : isDark ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-500 hover:bg-gray-100'}`}
                                        >
                                            {isEditing ? <Save size={14} /> : <Pencil size={14} />}
                                        </button>
                                        <button
                                            onClick={() => { setActiveNote(null); setIsEditing(false); }}
                                            className={`p-1.5 rounded-lg ${isDark ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-500 hover:bg-gray-100'}`}
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    {isEditing ? (
                                        <textarea
                                            value={activeNote.content}
                                            onChange={e => updateNote('content', e.target.value)}
                                            rows={20}
                                            placeholder="Start typing your notes... (Markdown supported!)"
                                            className={`w-full bg-transparent border-none outline-none text-sm leading-relaxed resize-none font-mono ${isDark ? 'text-slate-300 placeholder-slate-600' : 'text-slate-700 placeholder-slate-400'}`}
                                        />
                                    ) : (
                                        <div className={`prose prose-sm max-w-none ${isDark ? 'prose-invert' : ''}`}>
                                            <pre className={`whitespace-pre-wrap text-sm leading-relaxed font-sans ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                                                {activeNote.content || 'Click the pencil icon to start editing...'}
                                            </pre>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className={`${card} border rounded-2xl p-16 text-center`}
                            >
                                <div className="text-6xl mb-4">📓</div>
                                <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Select a note</h3>
                                <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                                    Pick a note from the sidebar or create a new one
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
