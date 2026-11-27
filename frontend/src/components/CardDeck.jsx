import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import {
    motion,
    AnimatePresence,
    useScroll,
    useSpring,
    useTransform,
    useMotionValueEvent
} from 'framer-motion';
import {
    ChevronLeft,
    ChevronRight,
    Github,
    ExternalLink,
    CheckCircle2,
    Layers,
    Sparkles,
    Maximize2,
    X,
    MoveHorizontal
} from 'lucide-react';

function wrapSigned(diff, total) {
    return ((((diff + total / 2) % total) + total) % total) - total / 2;
}

const DeckCard = ({
    project,
    index,
    total,
    continuousIndex,
    isActive,
    spreadX,
    onSelect,
    onInspect
}) => {
    // Circular signed offset keeps active card centered with cards fanned left & right
    const offset = useTransform(continuousIndex, (v) => wrapSigned(index - v, total));

    const x = useTransform(offset, (o) => o * spreadX);
    const y = useTransform(offset, (o) => Math.pow(Math.abs(o), 1.38) * 26);
    const rotate = useTransform(offset, (o) => o * 9.5);
    const scale = useTransform(offset, (o) => Math.max(0.76, 1 - Math.abs(o) * 0.065));
    const opacity = useTransform(
        offset,
        [-2.5, -2.2, -1, 0, 1, 2.2, 2.5],
        [0, 0.72, 0.92, 1, 0.92, 0.72, 0]
    );
    const zIndex = useTransform(offset, (o) => Math.round((total - Math.abs(o)) * 10));

    return (
        <motion.div
            style={{
                x,
                y,
                rotate,
                scale,
                opacity,
                zIndex,
                originY: 0.9
            }}
            whileHover={{
                scale: isActive ? 1.02 : 0.97,
                transition: { type: 'spring', stiffness: 320, damping: 24 }
            }}
            onClick={() => {
                if (!isActive) {
                    onSelect();
                } else {
                    onInspect();
                }
            }}
            className={`absolute w-[240px] sm:w-[290px] md:w-[320px] h-[330px] sm:h-[370px] rounded-[26px] overflow-hidden select-none border transition-shadow duration-300 flex flex-col justify-between cursor-pointer ${
                isActive
                    ? 'shadow-[0_28px_70px_-15px_rgba(59,130,246,0.38)] dark:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)] border-primary/50 dark:border-white/25 bg-white dark:bg-zinc-900'
                    : 'shadow-[0_18px_40px_-12px_rgba(0,0,0,0.18)] dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] border-black/10 dark:border-white/10 bg-white/95 dark:bg-zinc-900/95'
            }`}
        >
            {/* Card Visual Cover */}
            <div className={`relative h-[54%] w-full overflow-hidden bg-gradient-to-br ${project.accent || 'from-primary to-indigo-700'}`}>
                {project.image ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        draggable={false}
                        className="w-full h-full object-cover object-top pointer-events-none"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                ) : (
                    <div className="w-full h-full p-5 flex flex-col justify-between text-white relative">
                        <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/15 blur-2xl" />
                        <div className="absolute -left-6 bottom-0 w-28 h-28 rounded-full bg-black/20 blur-xl" />
                        <div className="relative z-10 flex items-center justify-between">
                            <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-widest">
                                {project.category}
                            </span>
                            <Layers size={18} className="opacity-80" />
                        </div>
                        <div className="relative z-10 space-y-1.5">
                            <div className="flex gap-1.5">
                                {project.techStack.slice(0, 3).map((t) => (
                                    <span key={t} className="px-2 py-0.5 rounded-md bg-black/25 text-[10px] font-bold">
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <p className="text-lg font-black tracking-tight leading-tight">{project.subtitle}</p>
                        </div>
                    </div>
                )}

                {/* Top Floating Badge */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/15 truncate">
                        {project.badge}
                    </span>
                    {isActive && (
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onInspect();
                            }}
                            title="Expand project details"
                            className="pointer-events-auto p-1.5 rounded-full bg-black/65 hover:bg-primary text-white backdrop-blur-md border border-white/15 transition-colors"
                        >
                            <Maximize2 size={13} />
                        </button>
                    )}
                </div>
            </div>

            {/* Card Body */}
            <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between bg-white dark:bg-zinc-900">
                <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block mb-0.5">
                        {project.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white leading-snug">
                        {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {project.description}
                    </p>
                </div>

                <div className="pt-2.5 border-t border-black/5 dark:border-white/10 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 3).map((tech) => (
                            <span
                                key={tech}
                                className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary"
                            >
                                {tech}
                            </span>
                        ))}
                        {project.techStack.length > 3 && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-text-secondary">
                                +{project.techStack.length - 3}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label="GitHub Repository"
                                className="p-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-primary hover:text-white transition-colors"
                            >
                                <Github size={13} />
                            </a>
                        )}
                        {project.live && project.live !== '#' && (
                            <a
                                href={project.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                aria-label="Live Demo"
                                className="p-1.5 rounded-full bg-primary text-white hover:scale-105 transition-transform"
                            >
                                <ExternalLink size={13} />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const CardDeck = ({ projects }) => {
    const hScrollRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [virtualStep, setVirtualStep] = useState(0);
    const [inspectedProject, setInspectedProject] = useState(null);
    const [spreadX, setSpreadX] = useState(125);

    const total = projects.length;

    const { scrollXProgress } = useScroll({
        container: hScrollRef
    });

    const smoothProgress = useSpring(scrollXProgress, {
        stiffness: 220,
        damping: 28,
        mass: 0.5
    });

    // Maps horizontal scroll [0..1] to [-total..+total] so midpoint (0.5) centers project 0
    const continuousIndex = useTransform(smoothProgress, [0, 1], [-total, total]);

    useLayoutEffect(() => {
        const el = hScrollRef.current;
        if (!el) return;
        const centerScroll = (el.scrollWidth - el.clientWidth) / 2;
        el.scrollLeft = centerScroll;
    }, [total]);

    useMotionValueEvent(continuousIndex, 'change', (latest) => {
        const roundedStep = Math.round(latest);
        const modIndex = ((roundedStep % total) + total) % total;
        setVirtualStep(roundedStep);
        setActiveIndex((prev) => (prev !== modIndex ? modIndex : prev));
    });

    useEffect(() => {
        const updateSpread = () => {
            if (window.innerWidth < 640) setSpreadX(54);
            else if (window.innerWidth < 1024) setSpreadX(95);
            else setSpreadX(128);
        };
        updateSpread();
        window.addEventListener('resize', updateSpread);
        return () => window.removeEventListener('resize', updateSpread);
    }, []);

    const scrollToStep = useCallback(
        (targetStep) => {
            const el = hScrollRef.current;
            if (!el) return;
            const clampedStep = Math.max(-total, Math.min(total, targetStep));
            const maxScroll = el.scrollWidth - el.clientWidth;
            const progress = (clampedStep + total) / (2 * total);
            el.scrollTo({
                left: progress * maxScroll,
                behavior: 'smooth'
            });
        },
        [total]
    );

    const handleNext = useCallback(() => {
        scrollToStep(virtualStep + 1 >= total ? virtualStep + 1 - total : virtualStep + 1);
    }, [virtualStep, total, scrollToStep]);

    const handlePrev = useCallback(() => {
        scrollToStep(virtualStep - 1 <= -total ? virtualStep - 1 + total : virtualStep - 1);
    }, [virtualStep, total, scrollToStep]);

    const handleSelectCard = useCallback(
        (targetIdx) => {
            const diff = wrapSigned(targetIdx - virtualStep, total);
            scrollToStep(virtualStep + diff);
        },
        [virtualStep, total, scrollToStep]
    );

    const activeProject = projects[activeIndex] || projects[0];

    return (
        <div className="space-y-6">
            {/* Horizontal-only Scrollable Deck Stage */}
            <div className="relative flex flex-col items-center justify-center">
                <div className="mb-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-xs font-semibold text-text-secondary">
                    <MoveHorizontal size={14} className="text-primary" />
                    Scroll left / right or click any side card to rotate
                </div>

                {/* Horizontal scroll container with sticky centered card stage */}
                <div
                    ref={hScrollRef}
                    tabIndex={0}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') handleNext();
                        if (e.key === 'ArrowLeft') handlePrev();
                    }}
                    className="deck-scrollbar w-full overflow-x-auto overflow-y-hidden pb-3 focus:outline-none"
                >
                    <div className="relative w-[300%] h-[400px] sm:h-[430px]">
                        <div className="sticky left-0 w-1/3 h-full flex items-center justify-center overflow-visible">
                            {projects.map((project, index) => (
                                <DeckCard
                                    key={project.id}
                                    project={project}
                                    index={index}
                                    total={total}
                                    continuousIndex={continuousIndex}
                                    isActive={index === activeIndex}
                                    spreadX={spreadX}
                                    onSelect={() => handleSelectCard(index)}
                                    onInspect={() => setInspectedProject(project)}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Deck Navigation Controls */}
                <div className="flex items-center gap-4 mt-4 z-20">
                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={handlePrev}
                        aria-label="Previous project"
                        className="p-2.5 rounded-full glass-card border border-black/10 dark:border-white/15 hover:bg-primary hover:text-white transition-colors"
                    >
                        <ChevronLeft size={16} />
                    </motion.button>

                    <div className="flex items-center gap-2 px-3 py-2 rounded-full glass-card border border-black/5 dark:border-white/10">
                        {projects.map((proj, idx) => (
                            <button
                                key={proj.id}
                                onClick={() => handleSelectCard(idx)}
                                aria-label={`Select ${proj.title}`}
                                className="relative h-2.5 flex items-center justify-center"
                            >
                                <span
                                    className={`block h-2 rounded-full transition-all duration-300 ${
                                        idx === activeIndex
                                            ? 'w-7 bg-primary'
                                            : 'w-2 bg-black/20 dark:bg-white/25 hover:bg-primary/60'
                                    }`}
                                />
                            </button>
                        ))}
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={handleNext}
                        aria-label="Next project"
                        className="p-2.5 rounded-full glass-card border border-black/10 dark:border-white/15 hover:bg-primary hover:text-white transition-colors"
                    >
                        <ChevronRight size={16} />
                    </motion.button>
                </div>
            </div>

            {/* Active Project Spotlight Details */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="bento-item p-6 md:p-8 rounded-3xl border border-black/5 dark:border-white/10 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-5 space-y-2.5">
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-black uppercase tracking-wider">
                                <Sparkles size={12} /> {activeProject.badge}
                            </div>
                            <h3 className="text-2xl font-black tracking-tight">{activeProject.title}</h3>
                            <p className="text-xs font-semibold text-text-secondary">{activeProject.subtitle}</p>
                            <div className="flex flex-wrap gap-2.5 pt-1">
                                {activeProject.github && (
                                    <a
                                        href={activeProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 rounded-full bg-black/5 dark:bg-white/10 hover:bg-primary hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                                    >
                                        <Github size={14} /> Code
                                    </a>
                                )}
                                {activeProject.live && activeProject.live !== '#' && (
                                    <a
                                        href={activeProject.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2 rounded-full bg-primary text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-primary/25 hover:scale-105 transition-transform"
                                    >
                                        <ExternalLink size={14} /> Live
                                    </a>
                                )}
                                <button
                                    type="button"
                                    onClick={() => setInspectedProject(activeProject)}
                                    className="px-4 py-2 rounded-full border border-black/10 dark:border-white/15 hover:border-primary text-xs font-bold flex items-center gap-1.5 transition-colors"
                                >
                                    <Maximize2 size={13} /> Details
                                </button>
                            </div>
                        </div>

                        <div className="lg:col-span-7 space-y-3">
                            <div className="space-y-2">
                                {activeProject.features.map((feat, idx) => (
                                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary">
                                        <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                                        <span className="leading-snug">{feat}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {activeProject.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary border border-primary/20"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Full Project Detail Modal */}
            <AnimatePresence>
                {inspectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setInspectedProject(null)}
                        className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.92, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.94, opacity: 0, y: 12 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/15 overflow-hidden shadow-2xl"
                        >
                            {inspectedProject.image && (
                                <div className="relative h-60 w-full bg-zinc-950 overflow-hidden">
                                    <img
                                        src={inspectedProject.image}
                                        alt={inspectedProject.title}
                                        className="w-full h-full object-cover object-top"
                                    />
                                    <button
                                        onClick={() => setInspectedProject(null)}
                                        className="absolute top-4 right-4 p-2 rounded-full bg-black/70 text-white hover:bg-primary transition-colors"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            )}
                            <div className="p-6 md:p-8 space-y-5">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <span className="text-xs font-black uppercase tracking-widest text-primary">
                                            {inspectedProject.badge}
                                        </span>
                                        <h3 className="text-3xl font-black mt-1">{inspectedProject.title}</h3>
                                        <p className="text-sm text-text-secondary">{inspectedProject.subtitle}</p>
                                    </div>
                                    {!inspectedProject.image && (
                                        <button
                                            onClick={() => setInspectedProject(null)}
                                            className="p-2 rounded-full bg-black/5 dark:bg-white/10 hover:bg-primary hover:text-white transition-colors"
                                        >
                                            <X size={18} />
                                        </button>
                                    )}
                                </div>

                                <p className="text-sm text-text-secondary leading-relaxed">
                                    {inspectedProject.description}
                                </p>

                                <div className="space-y-2.5">
                                    {inspectedProject.features.map((feat, idx) => (
                                        <div key={idx} className="flex items-start gap-2.5 text-sm text-text-secondary">
                                            <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                                            <span>{feat}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-2 pt-2">
                                    {inspectedProject.techStack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CardDeck;
