import React from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import PhoneInTalkRoundedIcon from '@mui/icons-material/PhoneInTalkRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import './Footer.css';

const footerLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
];

const socials = [
    { icon: <GitHubIcon sx={{ fontSize: 20 }} />, href: 'https://github.com/udaya1810', label: 'GitHub' },
    { icon: <LinkedInIcon sx={{ fontSize: 20 }} />, href: 'https://linkedin.com/in/udaya-baskar', label: 'LinkedIn' },
    { icon: <EmailRoundedIcon sx={{ fontSize: 20 }} />, href: 'mailto:udaya181099@gmail.com', label: 'Email' },
];

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-top-line" />
            <div className="footer-container">
                <div className="footer-content">
                    {/* Brand */}
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <div className="footer-logo-icon">UB</div>
                            <div>
                                <div className="footer-logo-name">Udaya Baskar</div>
                                <div className="footer-logo-role">MERN Stack Developer</div>
                            </div>
                        </a>
                        <p className="footer-tagline">
                            Building scalable, secure, and production-ready digital solutions
                            with modern MERN stack technologies and disciplined software engineering.
                        </p>
                        <div className="footer-socials">
                            {socials.map((s, i) => (
                                <a
                                    key={i}
                                    href={s.href}
                                    target={s.href.startsWith('mailto') ? undefined : '_blank'}
                                    rel={s.href.startsWith('mailto') ? undefined : 'noreferrer'}
                                    className="footer-social-link"
                                    aria-label={s.label}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="footer-nav">
                        <div className="footer-nav-title">Navigation</div>
                        {footerLinks.map((link) => (
                            <a key={link.label} href={link.href} className="footer-nav-link">
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Contact */}
                    <div className="footer-contact">
                        <div className="footer-nav-title">Contact & Hiring</div>
                        <a href="mailto:udaya181099@gmail.com" className="footer-contact-item">
                            <EmailRoundedIcon sx={{ fontSize: 16 }} />
                            <span>udaya181099@gmail.com</span>
                        </a>
                        <a href="tel:+916381064745" className="footer-contact-item">
                            <PhoneInTalkRoundedIcon sx={{ fontSize: 16 }} />
                            <span>+91 6381064745</span>
                        </a>
                        <div className="footer-contact-item no-link">
                            <PlaceRoundedIcon sx={{ fontSize: 16 }} />
                            <span>Pudukkottai, Tamil Nadu, India</span>
                        </div>
                        <a
                            href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                            download="Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                            className="footer-resume-btn"
                        >
                            <DescriptionRoundedIcon sx={{ fontSize: 16 }} />
                            <span>Download Official Resume</span>
                        </a>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="footer-bottom">
                    <div className="footer-bottom-left">
                        <span>© {new Date().getFullYear()} Udaya Baskar. All rights reserved.</span>
                    </div>
                    <div className="footer-bottom-right">
                        <span className="footer-made-with">
                            Crafted with <FavoriteRoundedIcon sx={{ fontSize: 14, color: '#FF6B6B', mx: '4px' }} /> using React.js, Material UI & Framer Motion
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
