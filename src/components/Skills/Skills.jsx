import React from 'react';
import { motion } from 'framer-motion';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import WebRoundedIcon from '@mui/icons-material/WebRounded';
import DnsRoundedIcon from '@mui/icons-material/DnsRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import BuildRoundedIcon from '@mui/icons-material/BuildRounded';
import './Skills.css';

const skillCategories = [
    {
        id: 'mern',
        title: 'MERN Stack Core',
        icon: <LayersRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#4F8CFF',
        skills: [
            { name: 'MongoDB', icon: '🍃' },
            { name: 'Mongoose ODM', icon: '🗄️' },
            { name: 'Express.js', icon: '⚡' },
            { name: 'React.js', icon: '⚛' },
            { name: 'Node.js', icon: '🟢' },
        ]
    },
    {
        id: 'lang',
        title: 'Programming Languages',
        icon: <CodeRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#9B6DFF',
        skills: [
            { name: 'JavaScript ES6+', icon: '🟨' },
            { name: 'TypeScript', icon: '🔷' },
            { name: 'PHP', icon: '🐘' },
            { name: 'SQL', icon: '🗃️' },
            { name: 'HTML5', icon: '🌐' },
            { name: 'CSS3', icon: '🎨' },
        ]
    },
    {
        id: 'frontend',
        title: 'Frontend Engineering',
        icon: <WebRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#38DDF8',
        skills: [
            { name: 'React.js', icon: '⚛' },
            { name: 'Redux', icon: '🔄' },
            { name: 'Context API', icon: '🔗' },
            { name: 'Bootstrap 5', icon: '🅱️' },
            { name: 'Responsive Design', icon: '📱' },
        ]
    },
    {
        id: 'backend',
        title: 'Backend & Architecture',
        icon: <DnsRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#FF6B6B',
        skills: [
            { name: 'Node.js', icon: '🟢' },
            { name: 'Express.js', icon: '⚡' },
            { name: 'REST API Design', icon: '🔌' },
            { name: 'GraphQL', icon: '🔺' },
            { name: 'MVC Architecture', icon: '🏗️' },
            { name: 'Secure API Design', icon: '🛡️' },
        ]
    },
    {
        id: 'database',
        title: 'Databases & Optimization',
        icon: <StorageRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#FFA500',
        skills: [
            { name: 'MongoDB', icon: '🍃' },
            { name: 'MySQL', icon: '🐬' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'Schema Design', icon: '📐' },
            { name: 'Query Optimization', icon: '⚡' },
            { name: 'Indexing', icon: '📑' },
        ]
    },
    {
        id: 'auth',
        title: 'Authentication & Security',
        icon: <SecurityRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#50C878',
        skills: [
            { name: 'JWT (JSON Web Token)', icon: '🔑' },
            { name: 'OAuth 2.0', icon: '🔐' },
            { name: 'RBAC (Role Based Access)', icon: '👥' },
            { name: 'Session Management', icon: '🗝️' },
        ]
    },
    {
        id: 'tools',
        title: 'DevOps & Development Tools',
        icon: <BuildRoundedIcon sx={{ fontSize: 24 }} />,
        color: '#FF69B4',
        skills: [
            { name: 'Git', icon: '📂' },
            { name: 'GitHub', icon: '🐙' },
            { name: 'GitHub Actions (CI/CD)', icon: '⚙️' },
            { name: 'Docker', icon: '🐳' },
            { name: 'Vercel', icon: '▲' },
            { name: 'Postman', icon: '📮' },
            { name: 'VS Code', icon: '💻' },
            { name: 'JIRA', icon: '📋' },
        ]
    },
];

const Skills = () => {
    return (
        <section className="skills-section section-container" id="skills">
            <motion.div
                className="section-header-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="section-label">Technical Stack</span>
                <h2 className="section-title">
                    My Technical <span className="gradient-text">Skills Dashboard</span>
                </h2>
                <p className="section-desc">
                    A comprehensive overview of technologies I work with daily to build
                    production-ready, scalable web applications.
                </p>
            </motion.div>

            <div className="skills-grid">
                {skillCategories.map((cat, i) => (
                    <motion.div
                        key={cat.id}
                        className="skill-category-card gradient-border"
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ delay: i * 0.07, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -5 }}
                    >
                        {/* Category header */}
                        <div className="skill-cat-header">
                            <div
                                className="skill-cat-icon"
                                style={{ color: cat.color, background: `${cat.color}15` }}
                            >
                                {cat.icon}
                            </div>
                            <h3 className="skill-cat-title" style={{ color: cat.color }}>
                                {cat.title}
                            </h3>
                        </div>

                        {/* Skills */}
                        <div className="skill-tags">
                            {cat.skills.map((skill, j) => (
                                <motion.div
                                    key={j}
                                    className="skill-tag"
                                    style={{
                                        borderColor: `${cat.color}25`,
                                        '--hover-bg': `${cat.color}14`,
                                        '--hover-border': `${cat.color}55`,
                                    }}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <span className="skill-tag-icon">{skill.icon}</span>
                                    <span>{skill.name}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Glow effect */}
                        <div
                            className="skill-card-glow"
                            style={{ background: `radial-gradient(ellipse at top left, ${cat.color}15, transparent 70%)` }}
                        />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
