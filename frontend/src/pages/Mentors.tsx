import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import { Calendar, Clock, Star, Video, CheckCircle2, ChevronRight, X, Sparkles, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import { TiltCard, FloatingOrb, Floating3DShape, StarField } from '../components/3d/Scene3D';

export default function Mentors() {
    const { theme } = useAuthStore();
    const [mentors, setMentors] = useState<any[]>([]);
    const [selectedMentor, setSelectedMentor] = useState<any>(null);
    const [slots, setSlots] = useState<any[]>([]);
    const [myBookings, setMyBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const isDark = theme === 'dark';

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [mentorsRes, bookingsRes] = await Promise.all([
                    api.get('/mentors/mentors'),
                    api.get('/mentors/my-bookings'),
                ]);
                setMentors(mentorsRes.data);
                setMyBookings(bookingsRes.data);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSelectMentor = async (mentor: any) => {
        setSlotsLoading(true);
        setSelectedMentor(mentor);
        try {
            const { data } = await api.get(`/mentors/slots/${mentor.id}`);
            setSlots(data);
        } finally {
            setSlotsLoading(false);
        }
    };

    const handleBook = async (slotId: string) => {
        try {
            const { data } = await api.post(`/mentors/book/${slotId}`);
            toast.success('🎉 Session booked! Check your email for the meeting link.');
            setSlots(prev => prev.filter(s => s.id !== slotId));
            setMyBookings(prev => [...prev, data.slot]);
        } catch (e: any) {
            toast.error(e.response?.data?.error || 'Booking failed');
        }
    };

    const card = isDark ? 'bg-slate-800/60 border-slate-700/80 backdrop-blur-xl' : 'bg-white/80 border-gray-200/80 backdrop-blur-xl';
    const textMuted = isDark ? 'text-slate-400' : 'text-slate-500';

    const mentorGradients = [
        'from-blue-500 to-cyan-500',
        'from-purple-500 to-pink-500',
        'from-orange-500 to-red-500',
        'from-green-500 to-teal-500',
        'from-indigo-500 to-blue-500',
        'from-pink-500 to-rose-500',
    ];

    return (
        <div className="flex flex-col gap-8 sm:gap-10 relative">
            {/* Background 3D elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
                <FloatingOrb size={200} color={isDark ? '#8b5cf615' : '#8b5cf608'} x="80%" y="15%" blur={60} />
                <FloatingOrb size={160} color={isDark ? '#ec489910' : '#ec489908'} x="10%" y="50%" blur={50} />
                <Floating3DShape shape="ring" size={40} color={isDark ? '#8b5cf625' : '#8b5cf612'} x="90%" y="30%" delay={0} />
                <Floating3DShape shape="disc" size={35} color={isDark ? '#ec489920' : '#ec489910'} x="5%" y="65%" delay={2} />
                {isDark && <StarField count={15} />}
            </div>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                <div>
                    <div className="flex items-center gap-3 mb-1 min-w-0">
                        <motion.div
                            whileHover={{ rotateY: 20, scale: 1.15 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25"
                        >
                            <BookOpen size={20} className="text-white" />
                        </motion.div>
                        <h1 className={`font-display text-2xl sm:text-3xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>1:1 Mentoring</h1>
                    </div>
                    <p className={`text-sm mt-1 ${textMuted}`}>Book a session with expert coding mentors and supercharge your learning!</p>
                </div>
            </div>

            {/* How it works — Premium 3D Banner */}
            <TiltCard intensity={5} className="rounded-2xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden rounded-2xl border border-purple-500/20"
                >
                    <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-r from-purple-900/30 via-pink-900/20 to-blue-900/30' : 'bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50'}`} />
                    <div className="absolute inset-0 mesh-gradient opacity-30" />
                    <div className="relative p-6 sm:p-8">
                        <div className="flex items-center gap-2 mb-5">
                            <Sparkles size={16} className="text-purple-500" />
                            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">How It Works</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: '🔍', step: '1', text: 'Choose a mentor', color: 'from-blue-500 to-cyan-500' },
                                { icon: '📅', step: '2', text: 'Pick a time slot', color: 'from-purple-500 to-pink-500' },
                                { icon: '💳', step: '3', text: 'Pay securely', color: 'from-green-500 to-teal-500' },
                                { icon: '🎥', step: '4', text: 'Join via Google Meet', color: 'from-orange-500 to-red-500' },
                            ].map((s, i) => (
                                <motion.div
                                    key={s.step}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-3 sm:flex-col sm:text-center"
                                >
                                    <motion.div
                                        animate={{ y: [0, -8, 0], rotateY: [0, 10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl shadow-lg shrink-0`}
                                    >
                                        {s.icon}
                                    </motion.div>
                                    <div>
                                        <div className={`text-[10px] font-bold uppercase tracking-widest ${textMuted} mb-0.5`}>Step {s.step}</div>
                                        <p className={`text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{s.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </TiltCard>

            {/* My Bookings with 3D */}
            <AnimatePresence>
                {myBookings.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative z-10">
                        <h2 className={`font-display text-xl font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            <span className="w-6 h-6 rounded-md bg-green-500/15 flex items-center justify-center"><CheckCircle2 size={14} className="text-green-500" /></span>
                            My Sessions
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {myBookings.map((booking, i) => (
                                <TiltCard key={booking.id} intensity={8} className="rounded-2xl">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        className={`${card} border rounded-2xl p-5`}
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <motion.div
                                                whileHover={{ rotateY: 15, scale: 1.1 }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-xl shadow-md"
                                            >
                                                {booking.mentorAvatar || '👨‍💻'}
                                            </motion.div>
                                            <div className="min-w-0">
                                                <p className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{booking.mentorName}</p>
                                                <p className={`text-xs truncate ${textMuted}`}>{booking.date} at {booking.startTime}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${booking.status === 'booked' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                                    'bg-gray-500/10 text-gray-400'
                                                }`}>
                                                {booking.status === 'booked' ? '✅ Confirmed' : booking.status}
                                            </span>
                                            <span className={`text-xs ${textMuted}`}>{booking.duration}h session</span>
                                        </div>
                                        {booking.meetingLink && (
                                            <motion.a
                                                href={booking.meetingLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.03, rotateX: -2 }}
                                                style={{ transformStyle: 'preserve-3d' }}
                                                className="mt-3 flex items-center gap-2 text-xs font-semibold text-primary-400 bg-primary-500/10 px-3 py-2 rounded-lg"
                                            >
                                                <Video size={14} /> Join Meeting
                                            </motion.a>
                                        )}
                                    </motion.div>
                                </TiltCard>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mentors Grid with 3D */}
            <div className="relative z-10">
                <h2 className={`font-display text-xl font-bold mb-5 flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    <span className="w-6 h-6 rounded-md bg-yellow-500/15 flex items-center justify-center"><Star size={14} className="text-yellow-500 fill-yellow-500" /></span>
                    Our Expert Mentors
                </h2>
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => <div key={i} className="h-60 rounded-2xl bg-gray-200 dark:bg-slate-700 animate-pulse" />)}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '800px' }}>
                        {mentors.map((mentor, i) => {
                            const gradientClass = mentorGradients[i % mentorGradients.length];
                            return (
                                <TiltCard key={mentor.id} intensity={10} className="rounded-2xl">
                                    <motion.div
                                        initial={{ opacity: 0, y: 30, rotateX: 8 }}
                                        animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                        transition={{ delay: i * 0.08, type: 'spring', stiffness: 100 }}
                                        className={`${card} border rounded-2xl overflow-hidden cursor-pointer group ${selectedMentor?.id === mentor.id ? 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-slate-950' : ''}`}
                                        onClick={() => handleSelectMentor(mentor)}
                                    >
                                        {/* Gradient header bar with 3D shine */}
                                        <div className={`h-2 bg-gradient-to-r ${gradientClass} relative overflow-hidden`}>
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-[shine_3s_ease-in-out_infinite]" />
                                        </div>

                                        <div className="p-6">
                                            <div className="flex items-start gap-4 mb-4 min-w-0">
                                                <motion.div
                                                    whileHover={{ rotateY: 20, scale: 1.15 }}
                                                    style={{ transformStyle: 'preserve-3d' }}
                                                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradientClass} flex items-center justify-center text-3xl shadow-lg shrink-0`}
                                                >
                                                    {mentor.avatar}
                                                </motion.div>
                                                <div className="flex-1 min-w-0">
                                                    <h3 className={`font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>{mentor.username}</h3>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        {[...Array(5)].map((_, j) => (
                                                            <Star key={j} size={12} className="text-yellow-400 fill-yellow-400" />
                                                        ))}
                                                        <span className={`text-xs ml-1 font-medium ${textMuted}`}>{mentor.rating}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-1.5">
                                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-slate-600'}`}>
                                                            {mentor.specialization}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <p className={`text-xs leading-relaxed mb-4 line-clamp-2 ${textMuted}`}>{mentor.bio}</p>

                                            <div className={`flex items-center justify-between pt-4 border-t ${isDark ? 'border-slate-700' : 'border-gray-100'}`}>
                                                <div>
                                                    <p className={`text-2xl font-display font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                                        $25<span className={`text-xs font-medium ${textMuted}`}>/hr</span>
                                                    </p>
                                                    <p className={`text-[10px] ${textMuted}`}>{mentor.sessionsCompleted} sessions done</p>
                                                </div>
                                                <motion.button
                                                    whileHover={{ scale: 1.08, rotateX: -3, boxShadow: '0 10px 25px rgba(99,102,241,0.25)' }}
                                                    whileTap={{ scale: 0.95 }}
                                                    style={{ transformStyle: 'preserve-3d' }}
                                                    className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl btn-glow"
                                                >
                                                    View Slots <ChevronRight size={14} />
                                                </motion.button>
                                            </div>
                                        </div>
                                    </motion.div>
                                </TiltCard>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Slots Modal / Section with 3D */}
            <AnimatePresence>
                {selectedMentor && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="relative z-10"
                    >
                        <div className="flex items-start justify-between gap-3 mb-5">
                            <h2 className={`font-display text-xl font-bold flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                <span className="w-6 h-6 rounded-md bg-blue-500/15 flex items-center justify-center"><Calendar size={14} className="text-blue-500" /></span>
                                <span className="min-w-0">Available Slots - {selectedMentor.username}</span>
                            </h2>
                            <button
                                onClick={() => setSelectedMentor(null)}
                                className={`p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors ${textMuted}`}
                            >
                                <X size={18} />
                            </button>
                        </div>
                        {slotsLoading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[...Array(3)].map((_, i) => <div key={i} className="h-36 rounded-2xl bg-gray-200 dark:bg-slate-700 animate-pulse" />)}
                            </div>
                        ) : slots.length === 0 ? (
                            <div className={`${card} border rounded-2xl p-12 text-center`}>
                                <motion.div
                                    animate={{ y: [0, -10, 0], rotateY: [0, 10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="text-6xl mb-4 inline-block"
                                    style={{ transformStyle: 'preserve-3d' }}
                                >
                                    📭
                                </motion.div>
                                <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-slate-900'}`}>No slots available right now</p>
                                <p className={`text-xs ${textMuted} mt-1`}>Check back later for new time slots!</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ perspective: '600px' }}>
                                {slots.map((slot: any, i: number) => (
                                    <TiltCard key={slot.id} intensity={10} className="rounded-2xl">
                                        <motion.div
                                            initial={{ opacity: 0, y: 15, rotateX: 8 }}
                                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                            transition={{ delay: i * 0.05, type: 'spring' }}
                                            className={`${card} border rounded-2xl p-5`}
                                        >
                                            <div className="flex items-center gap-2 mb-3">
                                                <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                                                    <Calendar size={14} className="text-blue-500" />
                                                </div>
                                                <span className={`font-semibold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>{slot.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2 mb-4">
                                                <Clock size={14} className={textMuted} />
                                                <span className={`text-sm ${textMuted}`}>{slot.startTime} – {slot.endTime}</span>
                                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${isDark ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-slate-500'}`}>{slot.duration}h</span>
                                            </div>
                                            <div className={`flex items-center justify-between pt-3 border-t ${isDark ? 'border-slate-700' : 'border-gray-100'}`}>
                                                <span className={`text-2xl font-display font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                                    ${slot.price}
                                                </span>
                                                <motion.button
                                                    onClick={() => handleBook(slot.id)}
                                                    whileHover={{ scale: 1.08, rotateX: -3, boxShadow: '0 10px 25px rgba(34,197,94,0.25)' }}
                                                    whileTap={{ scale: 0.95 }}
                                                    style={{ transformStyle: 'preserve-3d' }}
                                                    className="flex items-center gap-1.5 bg-gradient-to-r from-green-500 to-teal-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl"
                                                >
                                                    <CheckCircle2 size={14} />
                                                    Book Now
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    </TiltCard>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
