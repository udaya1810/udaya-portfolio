import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import HotelRoundedIcon from '@mui/icons-material/HotelRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import VolunteerActivismRoundedIcon from '@mui/icons-material/VolunteerActivismRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded';
import PrecisionManufacturingRoundedIcon from '@mui/icons-material/PrecisionManufacturingRounded';
import './Projects.css';

const featuredProjects = [
    {
        id: 1,
        title: 'Gym CRM Management System',
        category: 'Full Stack MERN Application',
        icon: <FitnessCenterRoundedIcon sx={{ fontSize: 28 }} />,
        color: '#4F8CFF',
        colorSecondary: '#38DDF8',
        github: 'https://github.com/udaya1810/gym-crm',
        description: 'A comprehensive full-stack Gym CRM Management System designed to streamline gym operations and member administration across multiple user roles.',
        features: [
            'Admin, Trainer, and Member role management',
            'Member registration, renewal & attendance tracking',
            'Membership billing, payment histories & receipt generation',
            'Trainer assignment, leave management & equipment maintenance tracking',
            'Secure JWT authentication & Role-Based Access Control (RBAC)',
            'Optimized MongoDB/MySQL schemas for high query performance',
        ],
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT', 'RBAC', 'Redux'],
        visual: 'crm'
    },
    {
        id: 2,
        title: 'Matrimony Web Application',
        category: 'Full Stack Matchmaking Platform',
        icon: <FavoriteRoundedIcon sx={{ fontSize: 28 }} />,
        color: '#9B6DFF',
        colorSecondary: '#FF6B9D',
        github: 'https://github.com/udaya1810/matrimony-app',
        description: 'A full-stack matrimony platform featuring user registration, profile management, matchmaking filters, and CI/CD deployment through Vercel.',
        features: [
            'User registration & multi-step profile builder',
            'Advanced matchmaking search with preference filtering',
            'Free and Premium subscription tiers with payment authorization',
            'JWT authentication & OAuth third-party login integration',
            'Strict Role-Based Access Control protecting private user data',
            'Automated CI/CD deployment pipeline through Vercel and GitHub Actions',
        ],
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT', 'OAuth', 'RBAC'],
        visual: 'matrimony'
    },
    {
        id: 3,
        title: 'Hotel Karuda – Booking Management',
        category: 'Reservation & Front-Office System',
        icon: <HotelRoundedIcon sx={{ fontSize: 28 }} />,
        color: '#FFA500',
        colorSecondary: '#FF6B6B',
        github: null,
        description: 'A hotel booking and reservation management system simplifying front-office workflows, guest registration, room assignment, and revenue tracking.',
        features: [
            'Guest registration & reservation lifecycle management',
            'Instant booking confirmation & automated cancellation processing',
            'Live room assignment & real-time inventory availability',
            'Segregated Admin module and Front Desk operator module',
            'Expedited check-in and check-out workflows with folio generation',
        ],
        tech: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'MVC Architecture'],
        visual: 'hotel'
    },
];

const clientWebsites = [
    { name: 'MUSCLE MAFIA Body Building & Fitness Studio', sector: 'Fitness & Health', icon: <FitnessCenterRoundedIcon sx={{ fontSize: 22 }} />, color: '#4F8CFF' },
    { name: 'Drac Gym & Fitness Center', sector: 'Fitness & Sports', icon: <FitnessCenterRoundedIcon sx={{ fontSize: 22 }} />, color: '#38DDF8' },
    { name: 'Masters NEET Academy', sector: 'Education & Coaching', icon: <SchoolRoundedIcon sx={{ fontSize: 22 }} />, color: '#9B6DFF' },
    { name: 'Sara Hussain Welfares', sector: 'Non-Profit Welfare', icon: <VolunteerActivismRoundedIcon sx={{ fontSize: 22 }} />, color: '#50C878' },
    { name: 'SPTC Startup TN Foundation', sector: 'Startup Incubation', icon: <RocketLaunchRoundedIcon sx={{ fontSize: 22 }} />, color: '#FF6B6B' },
    { name: 'Subramanian Polytechnic College', sector: 'Higher Education', icon: <SchoolRoundedIcon sx={{ fontSize: 22 }} />, color: '#FFA500' },
    { name: 'Pudugai Promoters', sector: 'Real Estate & Properties', icon: <ApartmentRoundedIcon sx={{ fontSize: 22 }} />, color: '#FF69B4' },
    { name: 'MVS Fabricators', sector: 'Industrial Engineering', icon: <PrecisionManufacturingRoundedIcon sx={{ fontSize: 22 }} />, color: '#7EC8E3' },
];

const clientTech = ['PHP', 'MySQL', 'React.js', 'Node.js', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'];

function ProjectVisual({ type, color, colorSecondary }) {
    if (type === 'crm') return (
        <div className="project-mockup crm-mockup">
            <div className="mock-topbar" style={{ background: `${color}20` }}>
                <div className="mock-dots"><span /><span /><span /></div>
                <div className="mock-title" style={{ color }}>GYM CRM Dashboard</div>
            </div>
            <div className="mock-body">
                <div className="mock-sidebar">
                    {['Dashboard', 'Members', 'Attendance', 'Billing', 'Equipment'].map((item, i) => (
                        <div key={i} className={`mock-nav-item ${i === 0 ? 'active' : ''}`}>
                            {item}
                        </div>
                    ))}
                </div>
                <div className="mock-content">
                    <div className="mock-stat-row">
                        {[{ l: 'Total Members', v: '248', c: color }, { l: 'Active Pass', v: '192', c: colorSecondary }].map((s, i) => (
                            <div key={i} className="mock-stat" style={{ borderColor: `${s.c}30` }}>
                                <div style={{ color: s.c, fontWeight: 800, fontSize: '1.2rem' }}>{s.v}</div>
                                <div style={{ color: '#8B9CC0', fontSize: '0.62rem' }}>{s.l}</div>
                            </div>
                        ))}
                    </div>
                    <div className="mock-chart-area" style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
                        <div className="mock-bar-row">
                            {[70, 90, 60, 80, 95, 75, 88].map((h, i) => (
                                <div key={i} className="mock-bar" style={{ height: `${h}%`, background: `linear-gradient(to top, ${color}, ${colorSecondary})` }} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    if (type === 'matrimony') return (
        <div className="project-mockup matrimony-mockup">
            <div className="mock-topbar" style={{ background: `${color}20` }}>
                <div className="mock-dots"><span /><span /><span /></div>
                <div className="mock-title" style={{ color }}>Matrimony Match Engine</div>
            </div>
            <div className="mock-body matrimony-body">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="profile-card-mock" style={{ borderColor: `${color}25` }}>
                        <div className="profile-avatar-mock" style={{ background: `${color}20`, color }}>
                            <FavoriteRoundedIcon sx={{ fontSize: 16 }} />
                        </div>
                        <div className="profile-info-mock">
                            <div className="profile-name-mock" style={{ background: `${color}35`, borderRadius: 4 }} />
                            <div className="profile-detail-mock" style={{ background: `${color}18`, borderRadius: 4 }} />
                            <div className="profile-badge-mock" style={{ background: `${color}20`, color, fontSize: '0.62rem', borderRadius: 4, padding: '2px 8px' }}>
                                {['Premium Tier', 'Verified Profile', 'Active Match'][i - 1]}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    if (type === 'hotel') return (
        <div className="project-mockup hotel-mockup">
            <div className="mock-topbar" style={{ background: `${color}20` }}>
                <div className="mock-dots"><span /><span /><span /></div>
                <div className="mock-title" style={{ color }}>Hotel Karuda Front Desk</div>
            </div>
            <div className="mock-body hotel-body">
                <div className="room-grid-mock">
                    {Array.from({ length: 9 }, (_, i) => (
                        <div
                            key={i}
                            className="room-cell-mock"
                            style={{
                                background: i % 3 === 0 ? `${color}20` : i % 3 === 1 ? `${colorSecondary}15` : 'rgba(255,255,255,0.03)',
                                borderColor: i % 3 === 0 ? `${color}40` : i % 3 === 1 ? `${colorSecondary}30` : 'rgba(255,255,255,0.05)',
                                color: i % 3 === 0 ? color : i % 3 === 1 ? colorSecondary : '#667',
                                fontSize: '0.65rem',
                            }}
                        >
                            {['Booked', 'Available', 'Checked In'][i % 3]}
                        </div>
                    ))}
                </div>
                <div className="hotel-info-mock">
                    <div style={{ color, fontSize: '0.78rem', fontWeight: 700 }}>Front Office Folio Engine</div>
                    <div style={{ color: '#8B9CC0', fontSize: '0.68rem', marginTop: 4 }}>Fast Guest Check-in & Invoicing</div>
                </div>
            </div>
        </div>
    );

    return null;
}

const Projects = () => {
    const [expanded, setExpanded] = useState({});

    const toggleExpand = (id) => {
        setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <section className="projects-section section-container" id="projects">
            <motion.div
                className="section-header-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="section-label">Featured Work</span>
                <h2 className="section-title">
                    Projects That <span className="gradient-text">Define My Work</span>
                </h2>
                <p className="section-desc">
                    Production-ready applications built with modern technologies, clean architecture,
                    and real-world business requirements.
                </p>
            </motion.div>

            {/* Featured Projects */}
            <div className="projects-featured">
                {featuredProjects.map((project, i) => (
                    <motion.div
                        key={project.id}
                        className="project-card-featured gradient-border"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {/* Visual */}
                        <div
                            className="project-visual-panel"
                            style={{ background: `linear-gradient(135deg, ${project.color}12, ${project.colorSecondary}08)` }}
                        >
                            <ProjectVisual type={project.visual} color={project.color} colorSecondary={project.colorSecondary} />
                        </div>

                        {/* Content */}
                        <div className="project-content-panel">
                            <div className="project-top-row">
                                <div className="project-emoji" style={{ background: `${project.color}15`, color: project.color }}>
                                    {project.icon}
                                </div>
                                <div>
                                    <div className="project-category">{project.category}</div>
                                    <h3 className="project-title" style={{ color: project.color }}>{project.title}</h3>
                                </div>
                            </div>

                            <p className="project-desc">{project.description}</p>

                            {/* Features (expandable) */}
                            <div className="project-features-wrap">
                                <ul className="project-features">
                                    {project.features.slice(0, expanded[project.id] ? undefined : 3).map((f, fi) => (
                                        <li key={fi} className="project-feature-item">
                                            <CheckCircleRoundedIcon sx={{ fontSize: 16, color: project.color, mt: '3px', flexShrink: 0 }} />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                {project.features.length > 3 && (
                                    <button
                                        className="features-toggle"
                                        onClick={() => toggleExpand(project.id)}
                                        style={{ color: project.color }}
                                    >
                                        {expanded[project.id] ? (
                                            <><KeyboardArrowUpRoundedIcon sx={{ fontSize: 18 }} /> Show less</>
                                        ) : (
                                            <><KeyboardArrowDownRoundedIcon sx={{ fontSize: 18 }} /> +{project.features.length - 3} more features</>
                                        )}
                                    </button>
                                )}
                            </div>

                            {/* Tech stack */}
                            <div className="project-tech-row">
                                {project.tech.map((t, ti) => (
                                    <span
                                        key={ti}
                                        className="tech-pill"
                                        style={{ borderColor: `${project.color}35`, color: project.color, background: `${project.color}0E` }}
                                    >
                                        {t}
                                    </span>
                                ))}
                            </div>

                            {/* Links */}
                            <div className="project-links-row">
                                {project.github ? (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="project-link-btn"
                                        style={{ borderColor: `${project.color}35`, color: project.color }}
                                    >
                                        <GitHubIcon sx={{ fontSize: 17 }} />
                                        <span>View on GitHub</span>
                                    </a>
                                ) : (
                                    <span className="project-link-note">
                                        <CodeRoundedIcon sx={{ fontSize: 16 }} />
                                        <span>Private / Enterprise Deployment</span>
                                    </span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Client Websites Section */}
            <motion.div
                className="client-section"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="client-header">
                    <div className="client-header-left">
                        <span className="section-label">Client Showcase</span>
                        <h3 className="client-title">
                            8 Client Websites <span className="gradient-text">Delivered</span>
                        </h3>
                        <p className="client-desc">
                            End-to-end delivery across fitness, education, real estate, welfare, and industrial sectors —
                            frontend, backend, database, and deployment.
                        </p>
                        <div className="client-tech-row">
                            {clientTech.map((t, i) => (
                                <span key={i} className="tech-pill" style={{ borderColor: 'rgba(79,140,255,0.25)', color: 'var(--accent-blue)', background: 'rgba(79,140,255,0.08)' }}>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="clients-grid">
                    {clientWebsites.map((client, i) => (
                        <motion.div
                            key={i}
                            className="client-card gradient-border"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, duration: 0.5 }}
                            whileHover={{ y: -4, scale: 1.02 }}
                        >
                            <div className="client-icon" style={{ background: `${client.color}15`, color: client.color }}>
                                {client.icon}
                            </div>
                            <div className="client-info">
                                <div className="client-name">{client.name}</div>
                                <div className="client-sector" style={{ color: client.color }}>
                                    {client.sector}
                                </div>
                            </div>
                            <div
                                className="client-card-glow"
                                style={{ background: `radial-gradient(circle, ${client.color}15, transparent)` }}
                            />
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
