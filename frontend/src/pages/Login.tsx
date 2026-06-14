import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { Eye, EyeOff, Loader2, ArrowRight, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { HeroScene3D, TiltCard, Floating3DText, StarField } from '../components/3d/Scene3D';

const demoAccounts = [
    { role: '🎓 Student', email: 'alex@example.com', password: 'demo123', desc: 'Full student dashboard' },
    { role: '🛡️ Admin', email: 'admin@kidscode.com', password: 'admin123', desc: 'Full admin access' },
    { role: '🔧 Developer', email: 'dev@kidscode.com', password: 'dev123', desc: 'Dev dashboard access' },
];

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const { login, isLoading } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            toast.success('Welcome back! 🎉');
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleDemoLogin = async (demoEmail: string, demoPass: string) => {
        setEmail(demoEmail);
        setPassword(demoPass);
        try {
            await login(demoEmail, demoPass);
            toast.success('Welcome to KidsCode Arena! 🚀');
            navigate('/dashboard');
        } catch {
            setError('Demo login failed. Make sure the backend is running.');
        }
    };

    return (
        <div className="min-h-screen flex" style={{ perspective: '1200px' }}>
            {/* Left panel — 3D Immersive */}
            <div className="hidden lg:flex lg:w-1/2 animated-gradient items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10" />
                <HeroScene3D />
                <StarField count={40} />
                <div className="relative text-white text-center z-10">
                    <motion.div
                        animate={{ y: [0, -15, 0], rotateY: [0, 20, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                        className="text-8xl mb-8 inline-block"
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        🚀
                    </motion.div>
                    <Floating3DText depth={4}>
                        <h2 className="font-display text-4xl font-extrabold mb-4">Welcome Back!</h2>
                    </Floating3DText>
                    <p className="text-white/80 text-lg mb-8 max-w-sm">Continue your coding adventure. Your streak is waiting for you!</p>
                    <div className="grid grid-cols-3 gap-4" style={{ perspective: '600px' }}>
                        {['🔥', '⚡', '🏆', '💎', '🎯', '🌟'].map((emoji, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ rotateY: 20, scale: 1.1, z: 30 }}
                                animate={{ y: [0, -6, 0] }}
                                transition={{ y: { duration: 3 + i * 0.5, repeat: Infinity }, duration: 0.3 }}
                                style={{ transformStyle: 'preserve-3d' }}
                                className="text-4xl bg-white/10 rounded-2xl p-4 backdrop-blur-sm border border-white/10 cursor-default"
                            >
                                {emoji}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right panel — 3D Form */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-6 bg-gray-50 dark:bg-slate-950 relative">
                <StarField count={15} />
                <motion.div
                    initial={{ opacity: 0, y: 30, rotateX: 5 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ duration: 0.6, type: 'spring', stiffness: 80 }}
                    className="w-full max-w-md relative z-10"
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
                        <motion.div
                            whileHover={{ rotateY: 180, scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="w-9 h-9 rounded-xl animated-gradient flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/25"
                        >
                            K
                        </motion.div>
                        <span className="font-display font-bold text-xl dark:text-white">KidsCode Arena</span>
                    </Link>

                    <Floating3DText depth={3}>
                        <h1 className="font-display text-3xl font-extrabold dark:text-white mb-2">Sign In</h1>
                    </Floating3DText>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">Ready to code? Let's go! 🎮</p>

                    {/* Demo quick access with 3D */}
                    <TiltCard intensity={6} className="rounded-2xl mb-6">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl">
                            <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 mb-3 uppercase tracking-wide">⚡ Quick Demo Access</p>
                            <div className="space-y-2">
                                {demoAccounts.map((acc) => (
                                    <motion.button
                                        key={acc.email}
                                        onClick={() => handleDemoLogin(acc.email, acc.password)}
                                        whileHover={{ scale: 1.02, rotateX: -2, boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }}
                                        whileTap={{ scale: 0.98 }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                        className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-3 px-3 py-2.5 bg-white dark:bg-slate-800 rounded-xl text-sm hover:bg-blue-50 dark:hover:bg-slate-700 transition-colors border border-gray-200 dark:border-slate-600 group text-left"
                                    >
                                        <span className="font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">{acc.role}</span>
                                        <span className="text-slate-400 dark:text-slate-500 text-xs truncate">{acc.desc}</span>
                                        <ArrowRight size={14} className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </TiltCard>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm"
                            >
                                <AlertCircle size={16} />
                                {error}
                            </motion.div>
                        )}

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all pr-12"
                                />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={isLoading}
                            whileHover={{ scale: 1.03, rotateX: -2, boxShadow: '0 20px 40px rgba(99,102,241,0.25)' }}
                            whileTap={{ scale: 0.97 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? <Loader2 size={20} className="animate-spin" /> : null}
                            {isLoading ? 'Signing in...' : 'Sign In 🎮'}
                        </motion.button>
                    </form>

                    <p className="text-center text-slate-500 dark:text-slate-400 text-sm mt-6">
                        New to KidsCode Arena?{' '}
                        <Link to="/register" className="text-primary-600 dark:text-primary-400 font-semibold hover:underline">
                            Create a free account →
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
