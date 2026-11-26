import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import './Stats.css';

function CountUp({ target, suffix = '', duration = 2000 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: '-50px' });

    useEffect(() => {
        if (!inView) return;
        let startTime = null;
        const numericTarget = parseFloat(target);
        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.floor(eased * numericTarget));
            if (progress < 1) requestAnimationFrame(step);
            else setCount(numericTarget);
        };
        requestAnimationFrame(step);
    }, [inView, target, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
    {
        value: '2',
        suffix: '+',
        label: 'Years of Experience',
        sub: 'Full Stack Development',
        color: '#3978FF',
        icon: '🚀',
    },
    {
        value: '8',
        suffix: '+',
        label: 'Client Websites',
        sub: 'Delivered End-to-End',
        color: '#8265FF',
        icon: '🌐',
    },
    {
        value: '5',
        suffix: '+',
        label: 'Production Apps',
        sub: 'Fully Deployed',
        color: '#20D9E8',
        icon: '⚡',
    },
    {
        value: '3',
        suffix: '',
        label: 'Major Full-Stack Projects',
        sub: 'CRM · Matrimony · Hotel',
        color: '#FF6B6B',
        icon: '🏗️',
    },
    {
        value: '50',
        suffix: '+',
        label: 'Machines Supervised',
        sub: 'Production Environment',
        color: '#F59E0B',
        icon: '🔧',
    },
];

const Stats = () => {
    return (
        <section className="stats-section">
            <div className="stats-container">
                <div className="stats-grid">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            className="stat-card gradient-border"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            whileHover={{ y: -5, scale: 1.02 }}
                        >
                            <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
                            <div
                                className="stat-value"
                                style={{ color: stat.color }}
                            >
                                <CountUp target={stat.value} suffix={stat.suffix} />
                            </div>
                            <div className="stat-label">{stat.label}</div>
                            <div className="stat-sub">{stat.sub}</div>
                            <div
                                className="stat-glow"
                                style={{ background: `radial-gradient(circle, ${stat.color}20, transparent 70%)` }}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;

