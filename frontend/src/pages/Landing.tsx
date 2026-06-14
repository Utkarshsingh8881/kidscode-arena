import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Code2, Trophy, Users, Zap, Star, ArrowRight, Shield, Globe, Play, Sparkles, Rocket, Brain, GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import { HeroScene3D, TiltCard, StarField, FloatingOrb, GlowButton } from '../components/3d/Scene3D';

const features = [
    { icon: Code2, color: 'from-blue-500 to-cyan-400', title: 'Code & Learn', desc: '50+ problems across Python, JavaScript, Java & C++. Perfect for all skill levels.' },
    { icon: Trophy, color: 'from-yellow-500 to-orange-400', title: 'Weekend Hackathons', desc: 'Compete every Saturday & Sunday. Win certificates, badges, and glory!' },
    { icon: Users, color: 'from-purple-500 to-pink-400', title: '1:1 Mentoring', desc: 'Book sessions with expert mentors. Get personalized guidance on your coding journey.' },
    { icon: Zap, color: 'from-green-500 to-teal-400', title: 'Streak System', desc: 'Build coding habits with daily streaks. Earn bonus XP and unlock exclusive badges.' },
    { icon: Shield, color: 'from-red-500 to-rose-400', title: 'Safe for Kids', desc: 'COPPA-compliant. Moderated content. Parent dashboard. Your child is always safe.' },
    { icon: Globe, color: 'from-indigo-500 to-blue-400', title: 'Global Community', desc: 'Join thousands of young coders from USA, UK, Canada, Australia & India.' },
];

const stats = [
    { number: '10,000+', label: 'Students', icon: '🎓' },
    { number: '50+', label: 'Problems', icon: '💡' },
    { number: '100+', label: 'Mentors', icon: '👨‍💻' },
    { number: '500+', label: 'Hackathons', icon: '🏆' },
];

const testimonials = [
    { name: 'Emma, Grade 6', avatar: '🐱', text: '"KidsCode Arena made me love programming! I solved my first problem and got 50 XP. Now I can\'t stop coding!"', country: '🇺🇸' },
    { name: 'Arjun, Grade 9', avatar: '🦊', text: '"The hackathons are so fun! I won 3rd place last weekend and got a certificate. My parents were so proud!"', country: '🇮🇳' },
    { name: 'Sophie, Grade 7', avatar: '🐼', text: '"My mentor Sarah helped me understand algorithms in just 2 sessions. Best investment in my education!"', country: '🇬🇧' },
];

const languages = [
    { name: 'Python', emoji: '🐍', color: 'bg-blue-500/10 text-blue-300 border-blue-500/20' },
    { name: 'JavaScript', emoji: '⚡', color: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20' },
    { name: 'Java', emoji: '☕', color: 'bg-orange-500/10 text-orange-300 border-orange-500/20' },
    { name: 'C++', emoji: '⚔️', color: 'bg-purple-500/10 text-purple-300 border-purple-500/20' },
    { name: 'Scratch Mode', emoji: '🧩', color: 'bg-green-500/10 text-green-300 border-green-500/20' },
];

const rankTiers = [
    { name: 'Bronze', emoji: '🥉', color: 'text-amber-500', range: '0–999 XP' },
    { name: 'Silver', emoji: '🥈', color: 'text-slate-400', range: '1000–1999 XP' },
    { name: 'Gold', emoji: '🥇', color: 'text-yellow-500', range: '2000–2999 XP' },
    { name: 'Platinum', emoji: '💎', color: 'text-cyan-400', range: '3000–4999 XP' },
    { name: 'Diamond', emoji: '👑', color: 'text-purple-400', range: '5000+ XP' },
];

export default function Landing() {
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.97]);

    return (
        <div className="min-h-screen bg-slate-950 overflow-hidden">
            {/* ── Navbar ── */}
            <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-slate-950/70 border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 w-full">
                    <Link to="/" className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl animated-gradient flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20">K</div>
                        <span className="font-display text-lg sm:text-xl font-bold text-white truncate">KidsCode <span className="gradient-text">Arena</span></span>
                    </Link>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                        <a href="#testimonials" className="hover:text-white transition-colors">Stories</a>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors px-3 sm:px-4 py-2 rounded-xl hover:bg-white/5 whitespace-nowrap shrink-0">Sign In</Link>
                        <Link to="/register" className="hidden sm:inline-flex text-sm font-semibold bg-gradient-to-r from-primary-600 to-accent-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all btn-glow whitespace-nowrap shrink-0">
                            Start Free
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ── Hero Section ── */}
            <section ref={heroRef} className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 min-h-screen flex flex-col items-center justify-center overflow-hidden">
                <HeroScene3D />
                <StarField count={50} />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />

                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full z-10"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center justify-center gap-2 bg-white/5 text-primary-300 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full mb-7 sm:mb-8 border border-white/10 backdrop-blur-sm max-w-full"
                    >
                        🔥 #1 Coding Platform for Kids (Grade 3–12) <Sparkles size={14} className="text-yellow-400" />
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-5 sm:mb-6"
                    >
                        <span className="text-white">Learn to Code.</span>
                        <br />
                        <span className="gradient-text">Level Up. Have Fun.</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-base sm:text-xl text-slate-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
                    >
                        The most exciting coding platform built for students aged 8–17.
                        Solve problems, win hackathons, earn badges, and grow with expert mentors!
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8"
                    >
                        <Link to="/register" className="w-full sm:w-auto">
                            <GlowButton className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 font-bold text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4 shine-effect">
                                <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
                                Start Coding for Free
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </GlowButton>
                        </Link>
                        <Link to="/login" className="w-full sm:w-auto">
                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-white/5 backdrop-blur-xl text-white font-bold text-base sm:text-lg px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl border border-white/10 hover:border-primary-500/30 transition-all"
                            >
                                <Play size={18} /> Demo Login
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Trust badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex flex-wrap items-center justify-center gap-3 text-sm text-slate-500 mb-8"
                    >
                        {['✅ Free to start', '🔒 Safe for kids', '🌍 Used in 50+ countries', '⭐ 4.9/5 parent rating'].map(badge => (
                            <span key={badge} className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 text-xs text-center">
                                {badge}
                            </span>
                        ))}
                    </motion.div>

                    {/* Language pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap gap-2 justify-center mb-12"
                    >
                        {languages.map(lang => (
                            <span key={lang.name} className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold ${lang.color} border`}>
                                {lang.emoji} {lang.name}
                            </span>
                        ))}
                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, y: [0, 8, 0] }}
                        transition={{ y: { duration: 2, repeat: Infinity }, opacity: { delay: 1 } }}
                        className="flex flex-col items-center gap-2"
                    >
                        <span className="text-xs text-slate-600 tracking-widest uppercase">Scroll to explore</span>
                        <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex items-start justify-center p-1.5">
                            <motion.div
                                animate={{ y: [0, 12, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-1.5 h-1.5 rounded-full bg-primary-500"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* ── Stats ── */}
            <section className="py-16 relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient opacity-90" />
                <div className="relative max-w-5xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center text-white p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10"
                        >
                            <div className="text-4xl mb-2">{stat.icon}</div>
                            <div className="text-3xl sm:text-4xl font-display font-extrabold">{stat.number}</div>
                            <div className="text-white/60 font-medium mt-1 text-sm">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── Features ── */}
            <section id="features" className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
                <FloatingOrb size={200} color="#6366f115" x="50%" y="50%" blur={80} />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-sm font-bold text-primary-400 uppercase tracking-widest mb-3 block">Why Kids Love Us</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4 text-white">
                                Everything a Young Coder <span className="gradient-text">Needs</span>
                            </h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                                From beginner Scratch-style blocks to advanced algorithms — we've got it all.
                            </p>
                        </motion.div>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f, i) => (
                            <TiltCard key={f.title} className="rounded-2xl">
                                <motion.div
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 group hover:border-white/20 transition-all h-full"
                                >
                                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg`}>
                                        <f.icon size={22} className="text-white" />
                                    </div>
                                    <h3 className="font-display text-lg font-bold mb-2 text-white">{f.title}</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                                </motion.div>
                            </TiltCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Rank Tiers ── */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-950" />
                <FloatingOrb size={250} color="#fbbf2415" x="50%" y="50%" blur={80} />
                <StarField count={20} />

                <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="text-center mb-14">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <span className="text-sm font-bold text-yellow-400 uppercase tracking-widest mb-3 block">Gamified Progress</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4 text-white">
                                Rise Through the <span className="gradient-text-gold">Ranks</span>
                            </h2>
                            <p className="text-slate-400">Earn XP by solving problems, maintaining streaks, and winning hackathons</p>
                        </motion.div>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {rankTiers.map((tier, i) => (
                            <motion.div
                                key={tier.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.05, y: -4 }}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-5 text-center min-w-[130px] cursor-default hover:border-white/20 transition-all"
                            >
                                <div className="text-4xl mb-2">{tier.emoji}</div>
                                <div className={`font-display font-bold ${tier.color}`}>{tier.name}</div>
                                <div className="text-xs text-slate-500 mt-1">{tier.range}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How It Works ── */}
            <section id="how-it-works" className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900" />

                <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="text-center mb-16">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <span className="text-sm font-bold text-green-400 uppercase tracking-widest mb-3 block">Simple Setup</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4 text-white">Get Started in <span className="gradient-text">3 Easy Steps</span></h2>
                        </motion.div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { step: '01', title: 'Create Account', desc: 'Sign up free in 30 seconds. Pick your avatar and grade level.', emoji: '✨', color: 'from-blue-500 to-cyan-500', icon: GraduationCap },
                            { step: '02', title: 'Pick a Problem', desc: 'Choose from 50+ coding problems. Filter by grade, difficulty, and language.', emoji: '🎯', color: 'from-purple-500 to-pink-500', icon: Brain },
                            { step: '03', title: 'Code & Earn', desc: 'Write code, pass tests, earn XP, unlock badges, and climb the leaderboard!', emoji: '🚀', color: 'from-orange-500 to-red-500', icon: Rocket },
                        ].map((step, i) => (
                            <TiltCard key={step.step} className="rounded-2xl">
                                <motion.div
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.12 }}
                                    className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 relative overflow-hidden h-full hover:border-white/20 transition-all"
                                >
                                    <div className="text-5xl mb-4">{step.emoji}</div>
                                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-sm mx-auto mb-4 shadow-lg`}>
                                        {i + 1}
                                    </div>
                                    <h3 className="font-display text-xl font-bold mb-3 text-white">{step.title}</h3>
                                    <p className="text-slate-400 leading-relaxed text-sm">{step.desc}</p>
                                </motion.div>
                            </TiltCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section id="testimonials" className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-slate-950" />
                <FloatingOrb size={200} color="#ec489915" x="70%" y="40%" blur={70} />
                <StarField count={20} />

                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="text-center mb-16">
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <span className="text-sm font-bold text-pink-400 uppercase tracking-widest mb-3 block">Real Stories</span>
                            <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4 text-white">Kids Love It 🌟</h2>
                            <p className="text-slate-400 text-lg">Join 10,000+ students who are already coding their future</p>
                        </motion.div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <TiltCard key={t.name} className="rounded-2xl">
                                <motion.div
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white/5 backdrop-blur-sm rounded-2xl p-7 border border-white/10 h-full hover:border-white/20 transition-all"
                                >
                                    <div className="flex gap-1 mb-4">
                                        {[...Array(5)].map((_, j) => <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />)}
                                    </div>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-5">{t.text}</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xl shadow-md">
                                            {t.avatar}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-white">{t.name} {t.country}</p>
                                            <p className="text-xs text-slate-500">Verified Student</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </TiltCard>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 animated-gradient" />
                <StarField count={30} />

                <div className="relative max-w-3xl mx-auto px-4 text-center text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-7xl mb-6">🚀</div>
                        <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-5 leading-tight">
                            Ready to Start Your<br />Coding Journey?
                        </h2>
                        <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
                            Join thousands of students who are already coding, competing, and learning every day. It's free to start!
                        </p>
                        <Link to="/register">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-3 bg-white text-primary-700 font-bold text-lg px-10 py-5 rounded-2xl shadow-2xl group"
                            >
                                🎉 Create Free Account
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </motion.div>
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* ── Footer ── */}
            <footer className="bg-black text-slate-500 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl animated-gradient flex items-center justify-center text-white font-bold text-lg shadow-lg">K</div>
                            <div>
                                <span className="font-display font-bold text-white block">KidsCode Arena</span>
                                <span className="text-xs text-slate-600">Making coding fun for kids worldwide</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 text-sm">
                            <a href="#features" className="hover:text-white transition-colors">Features</a>
                            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                            <a href="#testimonials" className="hover:text-white transition-colors">Stories</a>
                        </div>
                        <div className="text-sm">© 2025 KidsCode Arena. Safe, fun, and educational 🌍</div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
