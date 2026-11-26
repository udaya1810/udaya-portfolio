import React from 'react';
import { motion } from 'framer-motion';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import './Education.css';

const educations = [
    {
        degree: 'MBA – Financial Services Management',
        institution: 'Anna University (UCE Tiruchirappalli)',
        period: 'August 2022 – August 2024',
        type: 'Post Graduate Degree',
        icon: <SchoolRoundedIcon sx={{ fontSize: 22 }} />,
        color: '#4F8CFF',
    },
    {
        degree: 'BBA – Business Administration',
        institution: "H.H. The Rajah's College, Pudukkottai",
        university: 'Bharathidasan University',
        period: 'May 2019 – May 2022',
        type: 'Under Graduate Degree',
        icon: <SchoolRoundedIcon sx={{ fontSize: 22 }} />,
        color: '#9B6DFF',
    },
];

const certifications = [
    {
        title: 'MERN Stack Developer Certification',
        issuer: 'U.K. Info Tech',
        date: 'January 2025',
        achievement: 'Top 15% Performance Rating',
        color: '#38DDF8',
        icon: <WorkspacePremiumRoundedIcon sx={{ fontSize: 26 }} />,
    },
];

const Education = () => {
    return (
        <section className="education-section section-container" id="education">
            <motion.div
                className="section-header-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="section-label">Academic Background</span>
                <h2 className="section-title">
                    Education & <span className="gradient-text">Certifications</span>
                </h2>
            </motion.div>

            <div className="education-layout">
                {/* Education */}
                <div className="edu-col">
                    <h3 className="edu-col-title">
                        <SchoolRoundedIcon sx={{ fontSize: 20, color: '#4F8CFF' }} />
                        <span>Academic Degrees</span>
                    </h3>
                    <div className="edu-cards">
                        {educations.map((edu, i) => (
                            <motion.div
                                key={i}
                                className="edu-card gradient-border"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, duration: 0.6 }}
                                whileHover={{ y: -4 }}
                            >
                                <div className="edu-card-left">
                                    <div className="edu-icon" style={{ background: `${edu.color}15`, color: edu.color }}>
                                        {edu.icon}
                                    </div>
                                    <div className="edu-line" />
                                </div>
                                <div className="edu-card-content">
                                    <div className="edu-type-badge" style={{ color: edu.color, background: `${edu.color}10`, borderColor: `${edu.color}25` }}>
                                        {edu.type}
                                    </div>
                                    <h4 className="edu-degree" style={{ color: edu.color }}>{edu.degree}</h4>
                                    <div className="edu-institution">{edu.institution}</div>
                                    {edu.university && (
                                        <div className="edu-university">{edu.university}</div>
                                    )}
                                    <div className="edu-period">
                                        <CalendarMonthRoundedIcon sx={{ fontSize: 14 }} />
                                        <span>{edu.period}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certifications */}
                <div className="cert-col">
                    <h3 className="edu-col-title">
                        <WorkspacePremiumRoundedIcon sx={{ fontSize: 20, color: '#38DDF8' }} />
                        <span>Professional Certifications</span>
                    </h3>
                    {certifications.map((cert, i) => (
                        <motion.div
                            key={i}
                            className="cert-card"
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            whileHover={{ y: -4 }}
                        >
                            {/* Premium badge */}
                            <div className="cert-badge-wrap" style={{ borderColor: `${cert.color}35` }}>
                                <div className="cert-badge-inner">
                                    <div className="cert-icon" style={{ background: `${cert.color}15`, color: cert.color }}>
                                        {cert.icon}
                                    </div>
                                    <div className="cert-badge-stars" aria-label="Achievement rating">
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <StarRoundedIcon key={s} sx={{ fontSize: 14, color: cert.color }} />
                                        ))}
                                    </div>
                                </div>
                                <div className="cert-shine" aria-hidden="true" />
                            </div>

                            <div className="cert-content">
                                <div className="cert-issuer" style={{ color: cert.color }}>{cert.issuer}</div>
                                <h4 className="cert-title">{cert.title}</h4>
                                <div className="cert-date">
                                    <CalendarMonthRoundedIcon sx={{ fontSize: 14 }} />
                                    <span>{cert.date}</span>
                                </div>
                                {cert.achievement && (
                                    <div className="cert-achievement" style={{ background: `${cert.color}10`, borderColor: `${cert.color}25`, color: cert.color }}>
                                        <StarRoundedIcon sx={{ fontSize: 16, color: cert.color }} />
                                        <span>{cert.achievement}</span>
                                    </div>
                                )}
                            </div>

                            <div
                                className="cert-glow"
                                style={{ background: `radial-gradient(circle at 50% 0%, ${cert.color}25, transparent 70%)` }}
                            />
                        </motion.div>
                    ))}

                    {/* Career transition note */}
                    <motion.div
                        className="career-note gradient-border"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        <div className="career-note-icon">
                            <RocketLaunchRoundedIcon sx={{ fontSize: 26, color: '#4F8CFF' }} />
                        </div>
                        <div>
                            <div className="career-note-title">Career Transition Advantage</div>
                            <div className="career-note-desc">
                                Successfully transitioned from <strong>4+ years in Manufacturing Operations</strong> (Titan Company / Tata Group)
                                to <strong>Full Stack MERN Development</strong> — bringing operational discipline,
                                root-cause analysis, and high-stakes reliability directly into software engineering and architecture.
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Education;
