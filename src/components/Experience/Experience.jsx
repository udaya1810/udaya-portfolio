import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import './Experience.css';

const experiences = [
    {
        id: 1,
        role: 'Full-Stack MERN Developer',
        company: 'U.K. Info Tech',
        location: 'Pudukkottai, Tamil Nadu',
        period: 'March 2025 – Present',
        type: 'Full-time',
        isCurrent: true,
        color: '#4F8CFF',
        icon: '💻',
        responsibilities: [
            'Built and delivered 5+ production applications and 8 client websites using React.js, TypeScript, Node.js, Express.js, MongoDB, and MySQL.',
            'Handled requirements gathering, development, and deployment end-to-end.',
            'Rebuilt responsive user interfaces using React.js, TypeScript, Bootstrap 5, Redux, and Context API.',
            'Designed REST and GraphQL APIs using Node.js and Express.js following MVC architecture.',
            'Implemented Docker-based CI/CD pipelines with GitHub Actions.',
            'Implemented JWT/OAuth/RBAC multi-role authentication systems.',
            'Redesigned indexed PostgreSQL/MySQL schemas and optimized database queries.',
        ],
        tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Docker', 'JWT', 'RBAC']
    },
    {
        id: 2,
        role: 'Full-Stack MERN Developer Intern',
        company: 'U.K. Info Tech',
        location: 'Pudukkottai, Tamil Nadu',
        period: 'July 2024 – January 2025',
        type: 'Internship',
        isCurrent: false,
        color: '#9B6DFF',
        icon: '🎓',
        responsibilities: [
            'Started professional software development by building full-stack MERN applications.',
            'Developed Gym CRM with Admin, Trainer, and Member role management.',
            'Developed Matrimony platform with user profile management and authentication.',
        ],
        tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT']
    },
    {
        id: 3,
        role: 'Trainee Supervisor',
        company: 'Titan Company Limited (Tata Group)',
        location: 'Hosur, Tamil Nadu',
        period: 'October 2019 – February 2024',
        type: 'Full-time',
        isCurrent: false,
        color: '#FFA500',
        icon: '🏭',
        responsibilities: [
            'Supervised production operations across a 50+ machine production floor.',
            'Applied root-cause analysis and process discipline to maintain quality standards.',
            'Developed strong ownership, operational management, and problem-solving skills.',
            'Transferred manufacturing process discipline into software debugging and QA collaboration.',
        ],
        tags: ['Operations Management', 'Root Cause Analysis', 'Quality Control', 'Team Leadership']
    }
];

const ExperienceCard = ({ exp, index }) => {
    const [expanded, setExpanded] = useState(index === 0);

    return (
        <motion.div
            className={`exp-card gradient-border ${exp.isCurrent ? 'current' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: index * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Timeline dot */}
            <div className="exp-dot-wrap">
                <div className="exp-dot" style={{ background: exp.color }}>
                    <span style={{ color: 'white', fontSize: '1.1rem' }}>{exp.icon}</span>
                </div>
                {index < experiences.length - 1 && (
                    <div className="exp-line" style={{ background: `linear-gradient(to bottom, ${exp.color}55, transparent)` }} />
                )}
            </div>

            {/* Card content */}
            <div className="exp-card-body">
                {/* Header */}
                <div className="exp-header">
                    <div className="exp-header-left">
                        <div className="exp-top-row">
                            {exp.isCurrent && (
                                <span className="current-badge">
                                    <span className="current-dot" />
                                    Current Role
                                </span>
                            )}
                            <span className="exp-type-badge">{exp.type}</span>
                        </div>
                        <h3 className="exp-role" style={{ color: exp.color }}>{exp.role}</h3>
                        <div className="exp-meta">
                            <span className="exp-company">
                                <BusinessRoundedIcon sx={{ fontSize: 16 }} /> {exp.company}
                            </span>
                            <span className="exp-sep">·</span>
                            <span className="exp-location">
                                <PlaceRoundedIcon sx={{ fontSize: 15 }} /> {exp.location}
                            </span>
                        </div>
                        <div className="exp-period">
                            <CalendarMonthRoundedIcon sx={{ fontSize: 15 }} />
                            <span>{exp.period}</span>
                        </div>
                    </div>

                    <button
                        className="exp-toggle"
                        onClick={() => setExpanded(!expanded)}
                        aria-expanded={expanded}
                        aria-label={expanded ? 'Collapse details' : 'Expand details'}
                    >
                        {expanded ? (
                            <KeyboardArrowUpRoundedIcon sx={{ fontSize: 22 }} />
                        ) : (
                            <KeyboardArrowDownRoundedIcon sx={{ fontSize: 22 }} />
                        )}
                    </button>
                </div>

                {/* Tags */}
                <div className="exp-tags">
                    {exp.tags.map((tag, i) => (
                        <span
                            key={i}
                            className="exp-tag"
                            style={{ borderColor: `${exp.color}35`, color: exp.color, background: `${exp.color}0E` }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Responsibilities */}
                <AnimatePresence initial={false}>
                    {expanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="exp-details-wrapper"
                        >
                            <ul className="exp-responsibilities">
                                {exp.responsibilities.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.04 }}
                                        className="exp-resp-item"
                                    >
                                        <CheckCircleRoundedIcon sx={{ fontSize: 16, color: exp.color, mt: '3px', flexShrink: 0 }} />
                                        <span>{item}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

const Experience = () => {
    return (
        <section className="experience-section section-container" id="experience">
            <motion.div
                className="section-header-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="section-label">Career Timeline</span>
                <h2 className="section-title">
                    Professional <span className="gradient-text">Experience</span>
                </h2>
                <p className="section-desc">
                    My journey from operations management to full-stack development — building real-world
                    production applications with modern technologies.
                </p>
            </motion.div>

            <div className="experience-timeline">
                {experiences.map((exp, i) => (
                    <ExperienceCard key={exp.id} exp={exp} index={i} />
                ))}
            </div>
        </section>
    );
};

export default Experience;
