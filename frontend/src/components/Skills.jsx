import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '../data/data';
import { Code, Database, Wrench, Cpu, Terminal, Server, BrainCircuit, RotateCw, Layers } from 'lucide-react';

const categoryIcons = {
    Languages: <Terminal size={18} className="text-primary" />,
    Frontend: <Code size={18} className="text-primary" />,
    Backend: <Server size={18} className="text-primary" />,
    Databases: <Database size={18} className="text-primary" />,
    'Tools & DevOps': <Wrench size={18} className="text-primary" />,
    'AI Technologies': <BrainCircuit size={18} className="text-primary" />,
    'Core Concepts': <Cpu size={18} className="text-primary" />
};

const categorySummaries = {
    Languages: 'Core programming and query languages powering my backend services, AI scripts, and frontend apps.',
    Frontend: 'Modern UI technologies for building responsive, accessible, and animated web interfaces.',
    Backend: 'Server-side frameworks and API patterns for scalable, secure business logic.',
    Databases: 'Relational, document, vector, and in-memory stores for reliable data persistence and search.',
    'Tools & DevOps': 'Containerization, CI/CD automation, ORM tooling, and collaborative version control.',
    'AI Technologies': 'Retrieval-Augmented Generation, OCR extraction, embeddings, and LLM orchestration.',
    'Core Concepts': 'Computer science fundamentals behind efficient algorithms, OS concurrency, and database architecture.'
};

const Skills = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [activeCard, setActiveCard] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);

    const categories = ['All', ...skills.map((s) => s.category)];

    const visibleSkills =
        selectedCategory === 'All'
            ? skills
            : skills.filter((s) => s.category === selectedCategory);

    const openFlipCard = (cardData) => {
        setActiveCard(cardData);
        // Trigger 3D flip shortly after expansion starts so user sees it grow & flip
        setIsFlipped(false);
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setIsFlipped(true);
            });
        });
    };

    const closeFlipCard = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setActiveCard(null);
        }, 280);
    };

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && activeCard) {
                closeFlipCard();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [activeCard]);

    return (
        <section id="skills" className="py-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 px-2 gap-4">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-2 block">
                        Technical Toolkit
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black">
                        Skills <span className="text-luxury">& Technologies</span>
                    </h2>
                </div>
                <p className="text-text-secondary max-w-md text-sm font-medium leading-relaxed">
                    Click any technology or category card to expand and flip it—see what it is and where I use it. Click again to flip back.
                </p>
            </div>

            {/* Interactive Framer Motion Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-10 px-2">
                {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`relative px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                                isActive
                                    ? 'text-white'
                                    : 'text-text-secondary hover:text-[var(--text-primary)] bg-black/5 dark:bg-white/5'
                            }`}
                        >
                            {isActive && (
                                <motion.span
                                    layoutId="active-skill-filter"
                                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                    className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/25"
                                />
                            )}
                            <span className="relative z-10">{cat}</span>
                        </button>
                    );
                })}
            </div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <AnimatePresence mode="popLayout">
                    {visibleSkills.map((skillGroup, index) => {
                        const isWide =
                            selectedCategory !== 'All' ||
                            skillGroup.category === 'Tools & DevOps' ||
                            skillGroup.category === 'AI Technologies' ||
                            skillGroup.category === 'Core Concepts';

                        return (
                            <motion.div
                                layout
                                key={skillGroup.category}
                                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                                transition={{ duration: 0.25, delay: index * 0.03 }}
                                onClick={() =>
                                    openFlipCard({
                                        id: `category-${skillGroup.category}`,
                                        title: skillGroup.category,
                                        category: 'Technology Domain',
                                        what:
                                            categorySummaries[skillGroup.category] ||
                                            `Core ${skillGroup.category} capabilities used across full-stack and AI projects.`,
                                        usedIn: skillGroup.items.map((i) => i.name).join(' • ')
                                    })
                                }
                                className={`bento-item p-8 rounded-3xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl cursor-pointer hover:border-primary/40 transition-colors ${
                                    selectedCategory !== 'All'
                                        ? 'md:col-span-12'
                                        : isWide
                                        ? 'md:col-span-6 lg:col-span-4'
                                        : 'md:col-span-6 lg:col-span-3'
                                }`}
                            >
                                <div className="flex items-center justify-between gap-3 mb-6">
                                    <div className="flex items-center gap-3">
                                        {categoryIcons[skillGroup.category] || <Code size={18} className="text-primary" />}
                                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-text-secondary">
                                            {skillGroup.category}
                                        </h3>
                                    </div>
                                    <RotateCw size={13} className="text-text-secondary/50" />
                                </div>

                                <div className="flex flex-wrap gap-2.5">
                                    {skillGroup.items.map((skill) => (
                                        <motion.button
                                            type="button"
                                            key={skill.name}
                                            layoutId={`tech-card-${skill.name}`}
                                            whileHover={{ y: -3, scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                openFlipCard({
                                                    id: `tech-card-${skill.name}`,
                                                    title: skill.name,
                                                    category: skillGroup.category,
                                                    what: skill.what,
                                                    usedIn: skill.usedIn
                                                });
                                            }}
                                            className="px-4 py-2 bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-xl text-sm font-bold hover:bg-primary hover:text-white hover:border-primary dark:hover:bg-primary dark:hover:text-white transition-colors cursor-pointer text-left"
                                        >
                                            {skill.name}
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </motion.div>

            {/* Expanded 3D Flip Card Overlay (stays flipped until clicked back) */}
            <AnimatePresence>
                {activeCard && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeFlipCard}
                        className="fixed inset-0 z-[90] bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
                    >
                        <div
                            className="perspective-1200 w-full max-w-md"
                            onClick={(e) => {
                                e.stopPropagation();
                                closeFlipCard();
                            }}
                        >
                            <motion.div
                                layoutId={activeCard.id}
                                initial={{ scale: 0.72, rotateY: 0 }}
                                animate={{ scale: 1, rotateY: isFlipped ? 180 : 0 }}
                                exit={{ scale: 0.75, rotateY: 0, opacity: 0 }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 220,
                                    damping: 22
                                }}
                                className="relative w-full min-h-[340px] preserve-3d cursor-pointer"
                            >
                                {/* Front Face (shown briefly before/during flip back) */}
                                <div className="absolute inset-0 backface-hidden rounded-[2rem] p-8 bg-white dark:bg-zinc-900 border-2 border-primary/40 shadow-2xl flex flex-col items-center justify-center text-center gap-4">
                                    <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                                        {categoryIcons[activeCard.category] || <Layers size={28} />}
                                    </div>
                                    <span className="text-xs font-black uppercase tracking-[0.25em] text-primary">
                                        {activeCard.category}
                                    </span>
                                    <h3 className="text-3xl font-black tracking-tight">{activeCard.title}</h3>
                                </div>

                                {/* Back Face (revealed after 180deg flip) */}
                                <div
                                    style={{ transform: 'rotateY(180deg)' }}
                                    className="absolute inset-0 backface-hidden rounded-[2rem] p-8 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-white border-2 border-primary/50 shadow-[0_30px_80px_-15px_rgba(59,130,246,0.45)] flex flex-col justify-between"
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary-light border border-primary/30 text-[10px] font-black uppercase tracking-widest">
                                                {activeCard.category}
                                            </span>
                                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-zinc-400">
                                                <RotateCw size={12} className="text-primary" /> Click to flip back
                                            </span>
                                        </div>

                                        <h3 className="text-3xl font-black tracking-tight text-white">
                                            {activeCard.title}
                                        </h3>

                                        <div className="pt-2">
                                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block mb-1.5">
                                                What it is
                                            </span>
                                            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-medium">
                                                {activeCard.what}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-5 border-t border-white/10">
                                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 block mb-1">
                                            Applied In
                                        </span>
                                        <p className="text-xs font-bold text-primary-light leading-relaxed">
                                            {activeCard.usedIn}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Skills;
