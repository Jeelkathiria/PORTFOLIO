import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/data';

const Navbar = () => {
    const { isDarkMode, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredNav, setHoveredNav] = useState(null);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Experience', href: '#experience' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-4xl">
            <div className="glass-card px-6 py-3.5 flex justify-between items-center rounded-full">
                <motion.a
                    href="#"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    className="text-2xl font-black tracking-tighter"
                >
                    JK<span className="text-primary italic">.</span>
                </motion.a>

                {/* Desktop Links with Framer Motion magnetic pill */}
                <div
                    onMouseLeave={() => setHoveredNav(null)}
                    className="hidden md:flex items-center gap-1 bg-black/[0.03] dark:bg-white/5 px-2 py-1.5 rounded-full border border-black/5 dark:border-white/5"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onMouseEnter={() => setHoveredNav(link.name)}
                            className="relative px-3.5 py-1.5 text-sm font-medium transition-colors hover:text-primary"
                        >
                            {hoveredNav === link.name && (
                                <motion.span
                                    layoutId="navbar-hover-pill"
                                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                                    className="absolute inset-0 rounded-full bg-white dark:bg-white/10 shadow-sm"
                                />
                            )}
                            <span className="relative z-10">{link.name}</span>
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-3">
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={personalInfo.resumeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:flex items-center gap-2 text-sm font-bold bg-primary/10 text-primary px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-colors"
                    >
                        Resume
                    </motion.a>
                    <motion.button
                        whileTap={{ scale: 0.9, rotate: 15 }}
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </motion.button>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                        className="md:hidden p-1"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden glass-card mt-4 p-6 rounded-[2rem]"
                    >
                        <div className="flex flex-col gap-5">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-xl font-bold hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <a
                                href={personalInfo.resumeLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsOpen(false)}
                                className="text-xl font-bold text-primary"
                            >
                                Download Resume
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
