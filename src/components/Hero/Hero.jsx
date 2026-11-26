import React from 'react';
import { motion } from 'framer-motion';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneInTalkRoundedIcon from '@mui/icons-material/PhoneInTalkRounded';
import TerminalRoundedIcon from '@mui/icons-material/TerminalRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-container">
                {/* Left Column: Authentic Developer Pitch */}
                <div className="hero-content">
                    {/* Status Pill */}
                    <div className="hero-status-row">
                        <span className="status-indicator">
                            <span className="status-ping" />
                            <span className="status-dot" />
                        </span>
                        <span className="status-text">Available for Full-time Roles · Immediate Joining</span>
                    </div>

                    {/* Headline */}
                    <div className="hero-headline-block">
                        <h1 className="hero-title">
                            Udaya Baskar
                        </h1>
                        <p className="hero-subtitle">
                            MERN Stack & Full Stack Developer
                        </p>
                    </div>

                    {/* Value Statement */}
                    <p className="hero-summary">
                        Full Stack Developer with <strong>2+ years of experience</strong> architecting 
                        production web applications, high-performance REST APIs, CRM suites, and 
                        data-driven dashboards using <strong>React, Node.js, Express, MongoDB, and TypeScript</strong>.
                    </p>

                    {/* Meta info */}
                    <div className="hero-info-grid">
                        <div className="info-cell">
                            <span className="info-label">Based in</span>
                            <span className="info-value">
                                <PlaceRoundedIcon sx={{ fontSize: 16, color: 'var(--accent-blue)', mr: 0.5 }} />
                                Pudukkottai, Tamil Nadu
                            </span>
                        </div>
                        <div className="info-cell">
                            <span className="info-label">Open to Relocation</span>
                            <span className="info-value">Chennai · Bengaluru · Coimbatore · Hosur · Remote</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="hero-actions">
                        <a href="#projects" className="btn-solid-primary">
                            <span>Explore Projects</span>
                            <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
                        </a>
                        <a 
                            href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                            download="Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                            className="btn-outline"
                        >
                            <DownloadRoundedIcon sx={{ fontSize: 18 }} />
                            <span>Download Resume</span>
                        </a>
                        <a 
                            href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-text-link"
                        >
                            <VisibilityRoundedIcon sx={{ fontSize: 17 }} />
                            <span>View PDF</span>
                        </a>
                    </div>

                    {/* Quick Contact & Socials */}
                    <div className="hero-footer-bar">
                        <div className="quick-contacts">
                            <a href="tel:+916381064745" className="contact-link">
                                <PhoneInTalkRoundedIcon sx={{ fontSize: 16 }} />
                                <span>+91 6381064745</span>
                            </a>
                            <a href="mailto:udaya181099@gmail.com" className="contact-link">
                                <EmailRoundedIcon sx={{ fontSize: 16 }} />
                                <span>udaya181099@gmail.com</span>
                            </a>
                        </div>
                        <div className="social-group">
                            <a href="https://github.com/udaya1810" target="_blank" rel="noreferrer" aria-label="GitHub Profile">
                                <GitHubIcon sx={{ fontSize: 20 }} />
                            </a>
                            <a href="https://linkedin.com/in/udaya-baskar" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile">
                                <LinkedInIcon sx={{ fontSize: 22 }} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Column: Clean Engineer Card with Real Profile & Production Stats */}
                <div className="hero-aside">
                    <div className="engineer-card">
                        {/* Card Header with real photo */}
                        <div className="card-profile-header">
                            <div className="profile-photo-container">
                                <img 
                                    src="/profile.jpg" 
                                    alt="Udaya Baskar" 
                                    className="profile-photo"
                                />
                            </div>
                            <div className="profile-meta">
                                <h3 className="profile-name">Udaya Baskar</h3>
                                <p className="profile-role">Full-Stack Engineer</p>
                                <div className="profile-badge">
                                    <CheckCircleRoundedIcon sx={{ fontSize: 14, color: 'var(--accent-cyan)', mr: 0.4 }} />
                                    <span>Verified Experience</span>
                                </div>
                            </div>
                        </div>

                        {/* Production Stats Bar */}
                        <div className="card-metrics">
                            <div className="metric-box">
                                <span className="metric-num">2+</span>
                                <span className="metric-text">Years Exp</span>
                            </div>
                            <div className="metric-box">
                                <span className="metric-num">5+</span>
                                <span className="metric-text">Production Apps</span>
                            </div>
                            <div className="metric-box">
                                <span className="metric-num">8+</span>
                                <span className="metric-text">Client Sites</span>
                            </div>
                        </div>

                        {/* Production Stack Console */}
                        <div className="card-terminal">
                            <div className="terminal-bar">
                                <TerminalRoundedIcon sx={{ fontSize: 15, color: '#94A3B8' }} />
                                <span>stack.config.ts</span>
                            </div>
                            <div className="terminal-body">
                                <div className="code-line"><span className="c-key">frontend:</span> <span className="c-str">["React", "TypeScript", "Redux"]</span></div>
                                <div className="code-line"><span className="c-key">backend:</span> <span className="c-str">["Node.js", "Express", "REST/GraphQL"]</span></div>
                                <div className="code-line"><span className="c-key">database:</span> <span className="c-str">["MongoDB", "MySQL", "PostgreSQL"]</span></div>
                                <div className="code-line"><span className="c-key">security:</span> <span className="c-str">["JWT", "OAuth", "Multi-Role RBAC"]</span></div>
                                <div className="code-line"><span className="c-key">background:</span> <span className="c-comment">// 4+ yrs Titan Company ops</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
