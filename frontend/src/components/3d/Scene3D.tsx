/**
 * 3D Scene Components — Clean CSS 3D + Framer Motion
 * Subtle, polished effects that stay within bounds
 */
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useState, useCallback } from 'react';
import type { ReactNode } from 'react';

/* ═══════════════════════════════════════════════════════════
   1. FloatingOrb — Soft glowing background orb
═══════════════════════════════════════════════════════════ */
export function FloatingOrb({
    size = 120,
    color = '#3b82f6',
    delay = 0,
    x = '50%',
    y = '50%',
    blur = 40,
}: {
    size?: number;
    color?: string;
    delay?: number;
    x?: string;
    y?: string;
    blur?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: [0.15, 0.3, 0.15],
                scale: [1, 1.08, 1],
            }}
            transition={{
                duration: 10 + Math.random() * 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay,
            }}
            style={{
                position: 'absolute',
                left: x,
                top: y,
                width: size,
                height: size,
                borderRadius: '50%',
                background: `radial-gradient(circle at 30% 30%, ${color}, transparent)`,
                filter: `blur(${blur}px)`,
                pointerEvents: 'none',
                transform: 'translate(-50%, -50%)',
            }}
        />
    );
}

/* ═══════════════════════════════════════════════════════════
   2. TiltCard — Subtle 3D hover (stays in bounds)
═══════════════════════════════════════════════════════════ */
export function TiltCard({
    children,
    className = '',
    intensity = 6,
}: {
    children: ReactNode;
    className?: string;
    intensity?: number;
    glareEnabled?: boolean;
    borderGlow?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);

    // Clamp intensity to max 8 degrees to prevent overflow
    const clampedIntensity = Math.min(intensity, 8);

    const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 25 });
    const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 25 });

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        rotateX.set(-(mouseY / (rect.height / 2)) * clampedIntensity);
        rotateY.set((mouseX / (rect.width / 2)) * clampedIntensity);
    }, [clampedIntensity, rotateX, rotateY]);

    const handleMouseLeave = useCallback(() => {
        rotateX.set(0);
        rotateY.set(0);
    }, [rotateX, rotateY]);

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformPerspective: 800,
            }}
            className={`${className}`}
        >
            {children}
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════════
   3. ParallaxLayer — Gentle mouse parallax
═══════════════════════════════════════════════════════════ */
export function ParallaxLayer({
    children,
    depth: _depth = 0,
    className = '',
}: {
    children: ReactNode;
    depth?: number;
    className?: string;
}) {
    // Disabled — parallax was moving content off screen
    return <div className={className}>{children}</div>;
}

/* ═══════════════════════════════════════════════════════════
   4. Floating3DShape — Small background decoration
═══════════════════════════════════════════════════════════ */
export function Floating3DShape({
    shape = 'cube',
    size = 40,
    color = '#6366f1',
    x = '50%',
    y = '50%',
    delay = 0,
}: {
    shape?: 'cube' | 'pyramid' | 'diamond' | 'ring' | 'disc';
    size?: number;
    color?: string;
    x?: string;
    y?: string;
    delay?: number;
}) {
    // Reduce size to keep decorations subtle
    const s = Math.min(size, 40);

    const shapeContent = () => {
        switch (shape) {
            case 'cube':
                return (
                    <div style={{
                        width: s, height: s,
                        background: `linear-gradient(135deg, ${color}30, ${color}10)`,
                        border: `1px solid ${color}20`,
                        borderRadius: 6,
                    }} />
                );
            case 'diamond':
                return (
                    <div style={{
                        width: s, height: s,
                        background: `linear-gradient(135deg, ${color}30, ${color}10)`,
                        border: `1px solid ${color}20`,
                        borderRadius: 4,
                        transform: 'rotate(45deg)',
                    }} />
                );
            case 'ring':
                return (
                    <div style={{
                        width: s, height: s,
                        borderRadius: '50%',
                        border: `2px solid ${color}30`,
                    }} />
                );
            case 'disc':
                return (
                    <div style={{
                        width: s, height: s,
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${color}25, transparent)`,
                    }} />
                );
            default:
                return null;
        }
    };

    return (
        <motion.div
            animate={{
                opacity: [0.3, 0.5, 0.3],
                y: [0, -10, 0],
                rotate: [0, 180, 360],
            }}
            transition={{
                duration: 20 + delay * 3,
                repeat: Infinity,
                ease: 'linear',
                delay,
            }}
            style={{
                position: 'absolute',
                left: x,
                top: y,
                pointerEvents: 'none',
                zIndex: 0,
            }}
        >
            {shapeContent()}
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════════
   5. HeroScene3D — Subtle animated background
═══════════════════════════════════════════════════════════ */
export function HeroScene3D() {
    return (
        <div style={{
            position: 'absolute', inset: 0,
            overflow: 'hidden', pointerEvents: 'none',
        }}>
            <FloatingOrb size={200} color="#6366f130" x="15%" y="25%" delay={0} blur={60} />
            <FloatingOrb size={150} color="#ec489920" x="80%" y="20%" delay={2} blur={50} />
            <FloatingOrb size={120} color="#22d3ee15" x="70%" y="70%" delay={4} blur={40} />
            <FloatingOrb size={160} color="#f59e0b15" x="10%" y="75%" delay={1} blur={50} />
            <Floating3DShape shape="diamond" size={25} color="#6366f1" x="15%" y="30%" delay={0} />
            <Floating3DShape shape="ring" size={30} color="#ec4899" x="82%" y="25%" delay={2} />
            <Floating3DShape shape="cube" size={20} color="#22d3ee" x="75%" y="65%" delay={1} />
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════
   6. AnimatedCounter — Simple animated value
═══════════════════════════════════════════════════════════ */
export function AnimatedCounter({
    value,
    className = '',
}: {
    value: string;
    className?: string;
}) {
    return (
        <motion.span
            key={value}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className={className}
            style={{ display: 'inline-block' }}
        >
            {value}
        </motion.span>
    );
}

/* ═══════════════════════════════════════════════════════════
   7. GlowButton — Button with hover glow
═══════════════════════════════════════════════════════════ */
export function GlowButton({
    children,
    className = '',
    onClick,
    gradient = 'from-primary-600 to-accent-600',
}: {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    gradient?: string;
}) {
    return (
        <motion.button
            onClick={onClick}
            whileHover={{
                scale: 1.03,
                boxShadow: '0 15px 35px rgba(99, 102, 241, 0.25)',
            }}
            whileTap={{ scale: 0.97 }}
            className={`relative bg-gradient-to-r ${gradient} text-white rounded-2xl transition-all duration-300 whitespace-nowrap shrink-0 ${className}`}
        >
            <span className="relative z-10 flex items-center justify-center gap-2 w-full h-full">{children}</span>
        </motion.button>
    );
}

/* ═══════════════════════════════════════════════════════════
   8. StarField — Animated star background
═══════════════════════════════════════════════════════════ */
export function StarField({ count = 30 }: { count?: number }) {
    const stars = useRef(
        Array.from({ length: count }, () => ({
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 2 + 0.5,
            delay: Math.random() * 5,
            duration: Math.random() * 3 + 2,
        }))
    ).current;

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {stars.map((star, i) => (
                <motion.div
                    key={i}
                    animate={{ opacity: [0.1, 0.6, 0.1] }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                    }}
                    style={{
                        position: 'absolute',
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: star.size,
                        height: star.size,
                        borderRadius: '50%',
                        background: 'white',
                    }}
                />
            ))}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════════
   9. Floating3DText — Text with subtle entrance
═══════════════════════════════════════════════════════════ */
export function Floating3DText({
    children,
    className = '',
    depth: _depth = 3,
}: {
    children: ReactNode;
    className?: string;
    depth?: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════════
   10. RotatingBadge — Interactive badge with flip
═══════════════════════════════════════════════════════════ */
export function RotatingBadge({
    emoji,
    label,
    className = '',
}: {
    emoji: string;
    label: string;
    className?: string;
}) {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <motion.div
            onClick={() => setIsFlipped(!isFlipped)}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: 'spring' }}
            style={{
                transformPerspective: 600,
                cursor: 'pointer',
            }}
            className={className}
        >
            <div style={{ backfaceVisibility: 'hidden' }}>
                <span className="text-4xl block">{emoji}</span>
                <span className="text-xs font-semibold mt-1 block">{label}</span>
            </div>
        </motion.div>
    );
}

/* ═══════════════════════════════════════════════════════════
   11. WaveBackground — Layered wave decoration
═══════════════════════════════════════════════════════════ */
export function WaveBackground({ color = '#6366f1' }: { color?: string }) {
    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
            {[0, 1, 2].map(i => (
                <motion.div
                    key={i}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                        duration: 6 + i * 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.5,
                    }}
                    style={{
                        position: 'absolute',
                        bottom: `${-20 + i * 15}%`,
                        left: '-5%',
                        right: '-5%',
                        height: '40%',
                        background: `linear-gradient(180deg, transparent, ${color}${['10', '08', '05'][i]})`,
                        borderRadius: '50% 50% 0 0',
                    }}
                />
            ))}
        </div>
    );
}
