import React from 'react';
import { motion } from 'framer-motion';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import WorkHistoryRoundedIcon from '@mui/icons-material/WorkHistoryRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import PrecisionManufacturingRoundedIcon from '@mui/icons-material/PrecisionManufacturingRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import './About.css';

const timelineItems = [
    {
        year: '2025 – Present',
        title: 'Full-Stack MERN Developer',
        org: 'U.K. Info Tech',
        icon: <WorkHistoryRoundedIcon sx={{ fontSize: 18 }} />,
        color: '#4F8CFF',
        isLatest: true,
    },
    {
        year: 'Jul 2024 – Jan 2025',
        title: 'MERN Developer Intern',
        org: 'U.K. Info Tech',
        icon: <CodeRoundedIcon sx={{ fontSize: 18 }} />,
        color: '#9B6DFF',
    },
    {
        year: '2022 – 2024',
        title: 'MBA – Financial Services',
        org: 'Anna University (UCE Tiruchirappalli)',
        icon: <SchoolRoundedIcon sx={{ fontSize: 18 }} />,
        color: '#38DDF8',
    },
    {
        year: 'Oct 2019 – Feb 2024',
        title: 'Trainee Supervisor',
        org: 'Titan Company Limited (Tata Group)',
        icon: <PrecisionManufacturingRoundedIcon sx={{ fontSize: 18 }} />,
        color: '#FFA500',
    },
    {
        year: '2019 – 2022',
        title: 'BBA – Business Administration',
        org: "H.H. The Rajah's College, Pudukkottai",
        icon: <SchoolRoundedIcon sx={{ fontSize: 18 }} />,
        color: '#FF6B6B',
    },
];

const specialties = [
    { 
        icon: <CodeRoundedIcon sx={{ fontSize: 22 }} />, 
        label: 'Frontend Engineering', 
        desc: 'React.js, Redux, Context API, TypeScript, Bootstrap 5, High Performance UI' 
    },
    { 
        icon: <StorageRoundedIcon sx={{ fontSize: 22 }} />, 
        label: 'Backend & APIs', 
        desc: 'Node.js, Express.js, REST API Design, GraphQL, MVC Architecture' 
    },
    { 
        icon: <DevicesRoundedIcon sx={{ fontSize: 22 }} />, 
        label: 'Database & Schemas', 
        desc: 'MongoDB, MySQL, PostgreSQL, Query Optimization, Indexing' 
    },
    { 
        icon: <SecurityRoundedIcon sx={{ fontSize: 22 }} />, 
        label: 'Auth & Multi-Role Security', 
        desc: 'JWT, OAuth, RBAC Multi-Role Access, Session Security' 
    },
];

const About = () => {
    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } }
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
    };

    return (
        <section className="about-section section-container" id="about">
            {/* Header */}
            <motion.div
                className="section-header-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="section-label">About Me</span>
                <h2 className="section-title">
                    Turning Ideas Into<br />
                    <span className="gradient-text">Powerful Digital Experiences</span>
                </h2>
            </motion.div>

            <div className="about-layout">
                {/* Left: Text + Specialties */}
                <motion.div
                    className="about-text-col"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.p variants={itemVariants} className="about-para">
                        I'm a passionate <strong>MERN Stack Developer</strong> with 2+ years of experience
                        developing and shipping production-ready web applications using React.js, Node.js,
                        Express.js, MongoDB, and TypeScript.
                    </motion.p>
                    <motion.p variants={itemVariants} className="about-para">
                        I specialize in building modern <strong>admin dashboards</strong>, <strong>CRM platforms</strong>,
                        REST and GraphQL APIs, secure authentication systems, and optimized database architectures.
                    </motion.p>
                    <motion.p variants={itemVariants} className="about-para">
                        I have delivered <strong>8 client websites</strong> and developed full-stack platforms
                        including Gym CRM, Matrimony, and Hotel Booking Management systems.
                    </motion.p>
                    <motion.p variants={itemVariants} className="about-para">
                        Before transitioning into software development, I worked for over <strong>4 years</strong> as
                        a <strong>Trainee Supervisor at Titan Company Limited (Tata Group)</strong>, where I developed
                        strong ownership, operational discipline, problem-solving, and teamwork skills.
                    </motion.p>

                    {/* Location */}
                    <motion.div variants={itemVariants} className="about-location">
                        <PlaceRoundedIcon sx={{ fontSize: 18, color: '#4F8CFF', mt: '2px', flexShrink: 0 }} />
                        <span>Pudukkottai, Tamil Nadu, India &nbsp;·&nbsp; Open to Chennai, Bengaluru, Coimbatore, Hosur, Remote</span>
                    </motion.div>

                    {/* Specialties */}
                    <motion.div variants={itemVariants} className="about-specialties">
                        {specialties.map((s, i) => (
                            <motion.div
                                key={i}
                                className="specialty-card gradient-border"
                                whileHover={{ y: -4, scale: 1.01 }}
                            >
                                <div className="specialty-icon">{s.icon}</div>
                                <div>
                                    <div className="specialty-label">{s.label}</div>
                                    <div className="specialty-desc">{s.desc}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Right: Timeline */}
                <motion.div
                    className="about-timeline-col"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="mini-timeline">
                        <h3 className="timeline-title">My Career Journey</h3>
                        {timelineItems.map((item, i) => (
                            <motion.div
                                key={i}
                                className={`mini-timeline-item ${item.isLatest ? 'latest' : ''}`}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.5 }}
                            >
                                <div className="mt-dot-wrap">
                                    <div className="mt-dot" style={{ background: item.color }}>
                                        <span style={{ color: item.color }}>{item.icon}</span>
                                    </div>
                                    {i < timelineItems.length - 1 && <div className="mt-line" />}
                                </div>
                                <div className="mt-content gradient-border">
                                    <div className="mt-year" style={{ color: item.color }}>{item.year}</div>
                                    <div className="mt-title">{item.title}</div>
                                    <div className="mt-org">{item.org}</div>
                                    {item.isLatest && (
                                        <div className="mt-badge-current">Current Role</div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
