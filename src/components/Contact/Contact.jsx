import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PhoneInTalkRoundedIcon from '@mui/icons-material/PhoneInTalkRounded';
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import './Contact.css';

const contactInfo = [
    {
        icon: <PhoneInTalkRoundedIcon sx={{ fontSize: 22 }} />,
        label: 'Direct Phone',
        value: '+91 6381064745',
        href: 'tel:+916381064745',
        color: '#4F8CFF',
    },
    {
        icon: <EmailRoundedIcon sx={{ fontSize: 22 }} />,
        label: 'Email Address',
        value: 'udaya181099@gmail.com',
        href: 'mailto:udaya181099@gmail.com',
        color: '#9B6DFF',
    },
    {
        icon: <PlaceRoundedIcon sx={{ fontSize: 22 }} />,
        label: 'Current Location',
        value: 'Pudukkottai, Tamil Nadu, India',
        href: null,
        color: '#38DDF8',
    },
];

const socialLinks = [
    {
        icon: <LinkedInIcon sx={{ fontSize: 20 }} />,
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/udaya-baskar',
        color: '#4F8CFF',
    },
    {
        icon: <GitHubIcon sx={{ fontSize: 20 }} />,
        label: 'GitHub',
        href: 'https://github.com/udaya1810',
        color: '#9B6DFF',
    },
    {
        icon: <EmailRoundedIcon sx={{ fontSize: 20 }} />,
        label: 'Email',
        href: 'mailto:udaya181099@gmail.com',
        color: '#38DDF8',
    },
];

function validate(formData) {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required';
    if (!formData.email.trim()) errors.email = 'Valid email is required';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email)) errors.email = 'Enter a valid email address';
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    else if (formData.message.trim().length < 20) errors.message = 'Please provide at least 20 characters of detail';
    return errors;
}

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (touched[name]) {
            const newErrors = validate({ ...formData, [name]: value });
            setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        const newErrors = validate(formData);
        setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const allTouched = { name: true, email: true, subject: true, message: true };
        setTouched(allTouched);
        const validationErrors = validate(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        // Open mail client with pre-filled message
        const subject = encodeURIComponent(formData.subject);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        window.location.href = `mailto:udaya181099@gmail.com?subject=${subject}&body=${body}`;
        setSent(true);
    };

    return (
        <section className="contact-section section-container" id="contact">
            <motion.div
                className="section-header-block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <span className="section-label">Get In Touch</span>
                <h2 className="section-title">
                    Let's Build Something <span className="gradient-text">Amazing Together</span>
                </h2>
                <p className="section-desc">
                    I'm actively exploring Full Stack Developer and MERN Stack Developer opportunities.
                    Let's connect and discuss how I can contribute to your team.
                </p>
            </motion.div>

            <div className="contact-layout">
                {/* Left Info */}
                <motion.div
                    className="contact-info-col"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="contact-cards">
                        {contactInfo.map((info, i) => (
                            <motion.div
                                key={i}
                                className="contact-info-card gradient-border"
                                whileHover={{ y: -4, scale: 1.01 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="ci-icon" style={{ background: `${info.color}15`, color: info.color }}>
                                    {info.icon}
                                </div>
                                <div className="ci-content">
                                    <div className="ci-label">{info.label}</div>
                                    {info.href ? (
                                        <a href={info.href} className="ci-value" style={{ color: info.color }}>
                                            {info.value}
                                        </a>
                                    ) : (
                                        <div className="ci-value-plain">{info.value}</div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Relocation Preferences */}
                    <div className="availability-card gradient-border">
                        <div className="avail-header">
                            <span className="avail-dot" />
                            <span className="avail-title">Open to Immediate Opportunities</span>
                        </div>
                        <div className="avail-tags">
                            {['Chennai', 'Bengaluru', 'Coimbatore', 'Hosur', 'Remote'].map(city => (
                                <span key={city} className="avail-tag">{city}</span>
                            ))}
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="social-block">
                        <div className="social-title">Connect With Me</div>
                        <div className="social-links-row">
                            {socialLinks.map((s, i) => (
                                <motion.a
                                    key={i}
                                    href={s.href}
                                    target={s.href.startsWith('mailto') ? undefined : '_blank'}
                                    rel={s.href.startsWith('mailto') ? undefined : 'noreferrer'}
                                    className="social-btn gradient-border"
                                    style={{ '--c': s.color }}
                                    whileHover={{ y: -3 }}
                                    aria-label={s.label}
                                >
                                    <span style={{ color: s.color, display: 'flex' }}>{s.icon}</span>
                                    <span style={{ color: s.color }}>{s.label}</span>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Resume Card */}
                    <a
                        href="/Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                        download="Udaya_Baskar_MERN_Stack_Developer_Resume.pdf"
                        className="resume-download-card"
                    >
                        <DownloadRoundedIcon sx={{ fontSize: 24, color: '#4F8CFF' }} />
                        <div>
                            <div className="resume-dl-title">Download Verified Resume</div>
                            <div className="resume-dl-sub">Udaya_Baskar_MERN_Stack_Developer_Resume.pdf</div>
                        </div>
                    </a>
                </motion.div>

                {/* Right Form */}
                <motion.div
                    className="contact-form-col"
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="contact-form-card gradient-border">
                        <div className="form-header">
                            <h3>Send Me a Direct Message</h3>
                            <div className="form-note">
                                <InfoOutlinedIcon sx={{ fontSize: 16, color: '#38DDF8' }} />
                                <span>Submitting will open your default email app to deliver the message directly.</span>
                            </div>
                        </div>

                        <form className="contact-form" onSubmit={handleSubmit} noValidate>
                            <div className="form-row">
                                <div className={`form-field ${errors.name && touched.name ? 'has-error' : ''}`}>
                                    <label htmlFor="name">Your Name *</label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="e.g. Talent Acquisition Partner"
                                        value={formData.name}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        autoComplete="name"
                                    />
                                    {errors.name && touched.name && (
                                        <span className="field-error">{errors.name}</span>
                                    )}
                                </div>
                                <div className={`form-field ${errors.email && touched.email ? 'has-error' : ''}`}>
                                    <label htmlFor="email">Your Email Address *</label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="e.g. recruiter@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        autoComplete="email"
                                    />
                                    {errors.email && touched.email && (
                                        <span className="field-error">{errors.email}</span>
                                    )}
                                </div>
                            </div>

                            <div className={`form-field ${errors.subject && touched.subject ? 'has-error' : ''}`}>
                                <label htmlFor="subject">Subject *</label>
                                <input
                                    id="subject"
                                    name="subject"
                                    type="text"
                                    placeholder="e.g. MERN Stack Developer Opportunity"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />
                                {errors.subject && touched.subject && (
                                    <span className="field-error">{errors.subject}</span>
                                )}
                            </div>

                            <div className={`form-field ${errors.message && touched.message ? 'has-error' : ''}`}>
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    placeholder="Tell me about the role, technical requirements, team structure, and location..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                />
                                {errors.message && touched.message && (
                                    <span className="field-error">{errors.message}</span>
                                )}
                            </div>

                            <motion.button
                                type="submit"
                                className="form-submit-btn"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <SendRoundedIcon sx={{ fontSize: 19 }} />
                                <span>Send Message via Email</span>
                            </motion.button>

                            {sent && (
                                <div className="contact-success-banner">
                                    <CheckCircleRoundedIcon sx={{ fontSize: 18, color: '#38DDF8' }} />
                                    <span>Opening your email client to send the message. Looking forward to connecting!</span>
                                </div>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
