import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ExternalLink, FileText, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/data';

const SpotlightCard = ({ children, className = '', delay = 0 }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const [hovered, setHovered] = useState(false);

    const smoothX = useSpring(mouseX, { stiffness: 250, damping: 28 });
    const smoothY = useSpring(mouseY, { stiffness: 250, damping: 28 });

    const background = useTransform(
        [smoothX, smoothY],
        ([x, y]) =>
            `radial-gradient(380px circle at ${x}px ${y}px, rgba(59, 130, 246, 0.14), transparent 70%)`
    );

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay }}
            whileHover={{ y: -3 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className={`bento-item group relative ${className}`}
        >
            <motion.div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{ background, opacity: hovered ? 1 : 0 }}
            />
            {children}
        </motion.div>
    );
};

const Hero = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const secondsDeg = time.getSeconds() * 6;
    const minutesDeg = time.getMinutes() * 6 + time.getSeconds() * 0.1;
    const hoursDeg = ((time.getHours() % 12) + time.getMinutes() / 60) * 30;

    return (
        <section className="min-h-screen pt-32 pb-20 section-padding relative overflow-hidden">
            {/* Background Decor */}
            <div className="bg-blob blob-1"></div>
            <div className="bg-blob blob-2"></div>

            <div className="max-w-7xl mx-auto bento-grid">
                {/* Profile Card */}
                <SpotlightCard className="md:col-span-4" delay={0}>
                    <div className="relative z-10 space-y-6">
                        <h2 className="text-4xl font-black leading-tight">
                            {personalInfo.name.split(' ')[0]} <br />
                            <span className="text-luxury text-text-secondary">{personalInfo.name.split(' ')[1]}</span>
                        </h2>
                        <div className="flex items-center gap-2 text-text-secondary text-sm">
                            <MapPin size={14} className="text-primary" />
                            Mumbai, IN • {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                            className="relative aspect-[3/4] rounded-2xl overflow-hidden glass-card border-none bg-zinc-100 dark:bg-zinc-900"
                        >
                            <img
                                src="/profile.jpeg"
                                alt={personalInfo.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </motion.div>

                        <div className="flex gap-3 pt-2">
                            <motion.a
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="p-3 bg-black/5 dark:bg-white/5 hover:bg-primary/20 rounded-xl transition-colors"
                            >
                                <Github size={20} />
                            </motion.a>
                            <motion.a
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="p-3 bg-black/5 dark:bg-white/5 hover:bg-primary/20 rounded-xl transition-colors"
                            >
                                <Linkedin size={20} />
                            </motion.a>
                            <motion.a
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                href={`mailto:${personalInfo.email}`}
                                aria-label="Email"
                                className="p-3 bg-black/5 dark:bg-white/5 hover:bg-primary/20 rounded-xl transition-colors"
                            >
                                <Mail size={20} />
                            </motion.a>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Main Banner Card */}
                <SpotlightCard
                    delay={0.08}
                    className="md:col-span-8 bg-zinc-900 text-white dark:bg-white dark:text-black shadow-2xl"
                >
                    <div className="absolute top-8 right-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-70 z-10">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        Open to Opportunities
                    </div>

                    <div className="relative z-10 h-full flex flex-col justify-center gap-8">
                        <div className="space-y-4">
                            <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-[0.2em] opacity-70">
                                <Sparkles size={14} className="text-primary" /> Full-Stack & AI Engineer
                            </div>
                            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-none tracking-tighter">
                                SYSTEMS <br />
                                <span className="text-luxury font-medium text-primary">built to scale.</span>
                            </h1>
                        </div>

                        <p className="max-w-xl text-base md:text-lg opacity-80 leading-relaxed">
                            {personalInfo.heroIntro}
                        </p>

                        <div className="flex flex-wrap gap-4 pt-2">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="#projects"
                                className="px-7 py-4 bg-primary text-white font-bold rounded-full flex items-center gap-2 shadow-lg shadow-primary/30"
                            >
                                Explore Card Deck <ExternalLink size={18} />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href={personalInfo.resumeLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-7 py-4 bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/15 font-bold rounded-full flex items-center gap-2"
                            >
                                Resume <FileText size={18} />
                            </motion.a>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Live Clock / Location Card */}
                <SpotlightCard delay={0.15} className="md:col-span-5 h-[300px]">
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <h3 className="text-sm font-bold uppercase tracking-widest opacity-60">Current Location</h3>
                        <div className="flex-1 flex flex-col items-center justify-center gap-2">
                            <div className="w-24 h-24 rounded-full border-2 border-primary/30 flex items-center justify-center relative bg-primary/5">
                                {/* Hour hand */}
                                <motion.div
                                    animate={{ rotate: hoursDeg - 90 }}
                                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                                    className="absolute w-7 h-[3px] bg-slate-900 dark:bg-white rounded-full origin-left left-1/2"
                                />
                                {/* Minute hand */}
                                <motion.div
                                    animate={{ rotate: minutesDeg - 90 }}
                                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                                    className="absolute w-9 h-[2px] bg-primary rounded-full origin-left left-1/2"
                                />
                                {/* Second hand */}
                                <motion.div
                                    animate={{ rotate: secondsDeg - 90 }}
                                    transition={{ ease: 'linear', duration: 0.2 }}
                                    className="absolute w-10 h-[1.5px] bg-accent rounded-full origin-left left-1/2"
                                />
                                <div className="absolute w-2.5 h-2.5 bg-primary rounded-full ring-2 ring-white dark:ring-zinc-900"></div>
                            </div>
                            <p className="text-2xl font-bold mt-3">{personalInfo.location}</p>
                            <p className="text-sm text-text-secondary font-medium">B.Tech. IT @ KJSSE (CGPA: 9.24/10)</p>
                        </div>
                    </div>
                </SpotlightCard>

                {/* Focus / Core Stack Card */}
                <SpotlightCard delay={0.22} className="md:col-span-7">
                    <div className="relative z-10 space-y-5">
                        <h3 className="text-xl font-bold">
                            Full-Stack Engineering <br />
                            <span className="text-text-secondary">& Applied AI Pipelines</span>
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed max-w-lg">
                            Designing REST APIs, RAG-based semantic search with pgvector & LangChain, OCR document intelligence, and Dockerized CI/CD pipelines.
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                            {['React.js', 'Node.js', 'Python', 'PostgreSQL', 'pgvector', 'LangChain', 'Redis', 'Docker'].map((tech) => (
                                <motion.span
                                    key={tech}
                                    whileHover={{ y: -2, scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-4 py-2 bg-white dark:bg-zinc-800 border border-black/5 dark:border-white/10 rounded-full text-xs font-bold cursor-default shadow-sm"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </SpotlightCard>
            </div>
        </section>
    );
};

export default Hero;
