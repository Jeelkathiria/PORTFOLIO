import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, CheckCircle2, Layers, LayoutGrid } from 'lucide-react';
import { projects } from '../data/data';
import CardDeck from './CardDeck';

const Projects = () => {
    const [viewMode, setViewMode] = useState('deck');

    return (
        <section id="projects" className="py-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 px-2 gap-6">
                <div>
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-2 block">
                        Portfolio Showcase
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black">
                        Featured <span className="text-luxury">Projects</span>
                    </h2>
                    <p className="text-text-secondary max-w-xl text-sm font-medium leading-relaxed mt-3">
                        Interactive showcase of AI document intelligence, RAG pipelines, automated data migration, and production full-stack applications.
                    </p>
                </div>

                {/* Framer Motion View Toggle Pill */}
                <div className="inline-flex items-center p-1.5 rounded-full glass-card border border-black/10 dark:border-white/10">
                    <button
                        onClick={() => setViewMode('deck')}
                        className={`relative px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-colors ${
                            viewMode === 'deck' ? 'text-white' : 'text-text-secondary hover:text-[var(--text-primary)]'
                        }`}
                    >
                        {viewMode === 'deck' && (
                            <motion.span
                                layoutId="projects-view-pill"
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                            <Layers size={14} /> Card Deck
                        </span>
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`relative px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-colors ${
                            viewMode === 'grid' ? 'text-white' : 'text-text-secondary hover:text-[var(--text-primary)]'
                        }`}
                    >
                        {viewMode === 'grid' && (
                            <motion.span
                                layoutId="projects-view-pill"
                                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/30"
                            />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                            <LayoutGrid size={14} /> Bento Grid
                        </span>
                    </button>
                </div>
            </div>

            <AnimatePresence mode="wait">
                {viewMode === 'deck' ? (
                    <motion.div
                        key="deck-view"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                    >
                        <CardDeck projects={projects} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="grid-view"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-1 md:grid-cols-12 gap-8"
                    >
                        {projects.map((project, index) => {
                            const isFirst = index === 0;
                            return (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08 }}
                                    whileHover={{ y: -4 }}
                                    className={`bento-item group flex flex-col justify-between p-6 md:p-8 border border-black/5 dark:border-white/10 rounded-3xl bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl ${
                                        isFirst ? 'md:col-span-12 lg:col-span-8' : 'md:col-span-12 lg:col-span-4'
                                    }`}
                                >
                                    <div>
                                        {project.image && (
                                            <div className="relative w-full aspect-[16/9] mb-6 overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 shadow-lg group-hover:shadow-2xl transition-all">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                    }}
                                                />
                                            </div>
                                        )}

                                        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                                            <div className="flex flex-wrap gap-2">
                                                {project.techStack.slice(0, 5).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                            <div className="flex gap-2">
                                                {project.github && (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label="GitHub Repository"
                                                        className="p-3 bg-black/5 dark:bg-white/10 hover:bg-primary hover:text-white rounded-full transition-all"
                                                    >
                                                        <Github size={18} />
                                                    </a>
                                                )}
                                                {project.live && project.live !== '#' && (
                                                    <a
                                                        href={project.live}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        aria-label="Live Demo"
                                                        className="p-3 bg-primary text-white hover:scale-110 rounded-full transition-transform shadow-lg shadow-primary/25"
                                                    >
                                                        <ExternalLink size={18} />
                                                    </a>
                                                )}
                                            </div>
                                        </div>

                                        <span className="text-xs uppercase font-bold text-text-secondary tracking-widest block mb-1">
                                            {project.badge}
                                        </span>
                                        <h3 className="text-3xl font-black mb-1 group-hover:text-primary transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-text-secondary mb-3">{project.subtitle}</p>

                                        <p className="text-text-secondary text-sm leading-relaxed mb-6">
                                            {project.description}
                                        </p>

                                        {project.features && project.features.length > 0 && (
                                            <div className="space-y-2 mb-6 pt-4 border-t border-black/5 dark:border-white/5">
                                                <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3">
                                                    Key Highlights:
                                                </h4>
                                                <div className="grid grid-cols-1 gap-2">
                                                    {project.features.map((feature, i) => (
                                                        <div key={i} className="flex items-start gap-2.5 text-xs text-text-secondary">
                                                            <CheckCircle2 size={14} className="text-primary shrink-0 mt-0.5" />
                                                            <span className="leading-snug">{feature}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-6 border-t border-black/5 dark:border-white/5 flex flex-wrap justify-between items-center gap-4">
                                        <div className="flex gap-4">
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs font-bold flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
                                                >
                                                    <Github size={14} /> Repository
                                                </a>
                                            )}
                                            {project.live && project.live !== '#' && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs font-bold flex items-center gap-2 text-primary hover:underline transition-all"
                                                >
                                                    <ExternalLink size={14} /> Live Demo
                                                </a>
                                            )}
                                        </div>

                                        <div className="text-[10px] font-black uppercase tracking-widest opacity-40">
                                            {project.category}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
