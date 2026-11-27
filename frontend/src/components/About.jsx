import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/data';
import { Award, BookOpen, Briefcase } from 'lucide-react';

const About = () => {
    const stats = [
        {
            icon: <BookOpen size={24} />,
            label: 'Education',
            value: '9.24 / 10',
            sub: 'B.Tech. IT @ KJSSE (2023–2027)'
        },
        {
            icon: <Briefcase size={24} />,
            label: 'Industry Experience',
            value: '2 Internships',
            sub: 'Saturn Imports & Dhrishya Solutions'
        },
        {
            icon: <Award size={24} />,
            label: 'Hackathon',
            value: '3rd Rank',
            sub: 'Google Developer Groups (GDG)'
        }
    ];

    return (
        <section id="about" className="py-20">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bento-item md:col-span-12 lg:col-span-8 p-8 md:p-12 rounded-3xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl"
                >
                    <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-3 block">
                        Profile & Background
                    </span>
                    <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                        Engineering <span className="text-luxury">intelligent systems</span> from API to UI.
                    </h2>
                    <div className="space-y-5 text-base md:text-lg text-text-secondary leading-relaxed">
                        {personalInfo.bio.map((para, i) => (
                            <motion.p
                                key={i}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                            >
                                {para}
                            </motion.p>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Stats Grid */}
                <div className="md:col-span-12 lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -4, scale: 1.01 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.06, type: 'spring', stiffness: 280, damping: 22 }}
                            className="p-6 rounded-3xl border border-black/5 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl flex items-center gap-4 shadow-sm hover:shadow-xl transition-shadow"
                        >
                            <div className="p-4 rounded-2xl bg-primary/10 text-primary shrink-0">
                                {stat.icon}
                            </div>
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary block">
                                    {stat.label}
                                </span>
                                <h3 className="text-2xl font-black text-primary">{stat.value}</h3>
                                <p className="text-xs text-text-secondary font-semibold">{stat.sub}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
