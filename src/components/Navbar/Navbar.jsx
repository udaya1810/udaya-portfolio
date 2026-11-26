import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import './Navbar.css';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeLink, setActiveLink] = useState('#home');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
            const sections = navLinks.map(l => l.href.replace('#', ''));
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && window.scrollY >= el.offsetTop - 120) {
                    setActiveLink(`#${sections[i]}`);
                    break;
                }
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLinkClick = (href) => {
        setActiveLink(href);
        setIsOpen(false);
    };

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="nav-container">
                {/* Logo with profile thumbnail preview */}
                <a href="#home" className="nav-logo" onClick={() => handleLinkClick('#home')}>
                    <div className="logo-avatar-wrapper">
                        <img 
                            src="/profile.jpg" 
                            alt="Udaya Baskar" 
                            className="logo-avatar-img"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        <div className="logo-icon fallback" style={{ display: 'none' }}>
                            <span>UB</span>
                        </div>
                        <div className="logo-glow" />
                    </div>
                    <div className="logo-text-wrapper">
                        <span className="logo-name">Udaya Baskar</span>
                        <span className="logo-role">MERN Stack Developer</span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="nav-links">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`nav-item ${activeLink === link.href ? 'active' : ''}`}
                            onClick={() => handleLinkClick(link.href)}
                        >
                            {link.name}
                            <span className="nav-underline" />
                        </a>
                    ))}
                </div>

                {/* Action CTAs */}
                <div className="nav-cta">
                    <a
                        href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-resume-preview"
                        aria-label="Preview Resume in new tab"
                        title="View Resume in new tab"
                    >
                        <OpenInNewRoundedIcon sx={{ fontSize: 16 }} />
                        <span>View</span>
                    </a>
                    <a
                        href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                        download="Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                        className="btn-resume"
                        aria-label="Download Resume"
                    >
                        <DownloadRoundedIcon sx={{ fontSize: 17 }} />
                        <span>Resume</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="nav-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                <CloseRoundedIcon sx={{ fontSize: 26 }} />
                            </motion.div>
                        ) : (
                            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                <MenuRoundedIcon sx={{ fontSize: 26 }} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="mobile-menu-inner">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    className={`mobile-item ${activeLink === link.href ? 'active' : ''}`}
                                    onClick={() => handleLinkClick(link.href)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                            <div className="mobile-cta-group">
                                <motion.a
                                    href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mobile-view-btn"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <OpenInNewRoundedIcon sx={{ fontSize: 16 }} /> View Resume
                                </motion.a>
                                <motion.a
                                    href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                                    download="Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                                    className="mobile-resume-btn"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.05 }}
                                >
                                    <DownloadRoundedIcon sx={{ fontSize: 17 }} /> Download PDF
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
