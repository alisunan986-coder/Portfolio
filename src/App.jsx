import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
    Mail,
    ExternalLink,
    Download,
    Menu,
    X,
    Moon,
    Sun,
    Code2,
    Cpu,
    Globe,
    Database,
    Smartphone,
    Terminal,
    ChevronRight,
    Send,
    MapPin,
    Phone
} from 'lucide-react';
import './App.css';

const Loading = () => (
    <motion.div
        className="loading-screen"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1, delay: 2 }}
        onAnimationComplete={() => document.body.style.overflow = 'auto'}
    >
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="loading-content"
        >
            <h1 className="logo">Developer<span className="accent">.</span></h1>
            <div className="loading-bar">
                <motion.div
                    className="loading-progress"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />
            </div>
        </motion.div>
    </motion.div>
);
const Navbar = ({ isDarkMode, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About Me', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact Me', href: '#contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#" className="logo">
                    Developer<span className="accent">.</span>
                </a>

                <div className="nav-links desktop">
                    {navLinks.map((link) => (
                        <a key={link.name} href={link.href} className="nav-link">
                            {link.name}
                        </a>
                    ))}
                    <a href="/cv.jpg" download="Sunan_Ali_CV.jpg" className="btn btn-secondary cv-btn">
                        Download CV <Download size={18} />
                    </a>
                </div>

                <div className="nav-actions">
                    <button className="theme-toggle" onClick={toggleTheme}>
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button className="menu-toggle mobile" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mobile-menu"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="nav-link"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="btn btn-primary">Download CV</button>
                </motion.div>
            )}
        </nav>
    );
};

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-text"
                >
                    <p className="greeting glow-text">Hi, I am SUNAN ALI</p>
                    <h1 className="hero-title">
                        FULL STACK <br />
                        <span className="accent">WEB DEVELOPER</span>
                    </h1>
                    <p className="hero-description">
                        I build high-performance, visually stunning full-stack applications
                        with a focus on modern user experience and scalable architecture.
                    </p>
                    <div className="hero-btns">
                        <a href="#contact" className="btn btn-primary">Contact Me</a>
                        <a href="#projects" className="btn btn-secondary">View Projects</a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="hero-visual"
                >
                    <div className="visual-container glass">
                        <div className="code-header">
                            <div className="dots">
                                <span></span><span></span><span></span>
                            </div>
                            <p>portfolio.js</p>
                        </div>
                        <pre className="code-content">
                            <code>
                                {`const developer = {
  name: "SUNAN ALI",
  role: "Junior Full Stack Developer",
  tech: ["React", "Node.js"],
  status: "Ready for work",
  passion: "Clean code & UI/UX"
};

function buildFuture() {
  return developer.skills.map(skill => {
    return createMagic(skill);
  });
}`}
                            </code>
                        </pre>
                    </div>
                    <div className="floating-elements">
                        <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="float-icon code"><Code2 size={32} /></motion.div>
                        <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="float-icon database"><Database size={32} /></motion.div>
                        <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="float-icon globe"><Globe size={32} /></motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const About = () => {
    const skills = [
        { name: 'HTML/CSS', level: 95 },
        { name: 'JavaScript/React', level: 90 },
        { name: 'Node.js/Express', level: 85 },
        { name: 'PHP/MySQL', level: 55 },
        { name: 'Git/GitHub', level: 90 },
        { name: 'Tailwind CSS', level: 60 },
    ];

    return (
        <section id="about" className="about-section">
            <h2 className="section-title">About Me</h2>
            <div className="about-grid">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="about-image glass-card"
                >
                    <div className="profile-pic-wrapper">
                        <img src="/Sunan_Ali_Profile.jpg" alt="Sunan Ali" className="profile-pic" />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="about-bio glass-card"
                >
                    <h3>Who I Am</h3>
                    <p>
                        I'm a dedicated Computer Science student at Bahir-Dar University and a passionate Full Stack Developer.
                        I specialize in building scalable web applications with JavaScript, React.js, and Node.js.
                        I'm a disciplined learner with a focus on creating efficient, user-centric digital solutions.
                    </p>
                    <div className="bio-stats">
                        <div className="stat-item">
                            <span className="stat-num">2027</span>
                            <span className="stat-label">Graduation</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num">4th</span>
                            <span className="stat-label">Hackathon Rank</span>
                        </div>
                    </div>
                    <div className="languages mt-4">
                        <h4>Languages</h4>
                        <p>English, Amharic</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="about-skills glass-card"
                >
                    <h3>My Tech Stack</h3>
                    <div className="skill-bars">
                        {skills.map((skill) => (
                            <div key={skill.name} className="skill-item">
                                <div className="skill-info">
                                    <span>{skill.name}</span>
                                    <span>{skill.level}%</span>
                                </div>
                                <div className="skill-bar-bg">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="skill-bar-fill"
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const Experience = () => {
    const experiences = [
        {
            title: 'Frontend  Intern',
            company: '@codealpha Tech Solutions.',
            date: 'April 20th 2026',
            desc: 'Developing scalable web applications using React.js. Improved performance by 30%.',
        },
        {
            title: 'Hackathon Winner',
            company: 'BAHIR-DAR UNIVERSITY',
            date: 'April 2026',
            desc: 'Built an AI-driven trustworthy hiring system called smart-hire ai. Won 4th place among 50 teams.',
        },
        {
            title: 'Graphics Design',
            company: 'Belay-zeleke youth center',
            date: 'Jul 2025',
            desc: 'Gaining more experiance in designing logos,flyers and posters.',
        },
    ];

    return (
        <section id="experience" className="exp-section">
            <h2 className="section-title">Experience</h2>
            <div className="timeline">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className={`timeline-item \${index % 2 === 0 ? 'left' : 'right'}`}
                    >
                        <div className="timeline-content glass-card">
                            <span className="date glow-text">{exp.date}</span>
                            <h3>{exp.title}</h3>
                            <p className="company">{exp.company}</p>
                            <p>{exp.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

const Projects = () => {
    const projects = [
        {
            title: 'smart-hire-ai',
            desc: 'SmartHire AI helps businesses hire verified workers using AI matching and Fayda identity verification.',
            tech: ['React.js', 'Django', 'Python'],
            img: '/photo_2026-04-05_16-56-26.jpg',
            link: 'https://smart-hire-ai-eight.vercel.app/',
        },
        {
            title: 'E-Commerce Platform',
            desc: 'A full-featured online store with payment integration and admin dashboard.',
            tech: ['React', 'Node.js', 'MongoDB'],
            img: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800',
            link: 'https://ethiosuq.com/',
        },
        {
            title: 'My Portfolio',
            desc: 'A professional developer portfolio showcasing my skills and projects with a modern, responsive design and interactive elements.',
            tech: ['React.js', 'JavaScript', 'CSS3'],
            img: '/Screenshot 2026-05-08 154309.png',
        },

    ];

    return (
        <section id="projects" className="projects-section">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="project-card glass-card"
                    >
                        <div className="project-img-wrapper">
                            <img src={project.img} alt={project.title} className="project-img" />
                            <div className="project-overlay">
                                <div className="project-tech">
                                    {project.tech.map(t => <span key={t}>{t}</span>)}
                                </div>
                            </div>
                        </div>
                        <h3>{project.title}</h3>
                        <p>{project.desc}</p>
                        <div className="project-links">
                            <a href="#" className="btn-icon"><Code2 size={20} /></a>
                            <a href={project.link || "#"} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                                Live Demo <ExternalLink size={16} />
                            </a>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <h2 className="section-title">Contact Me</h2>
            <div className="contact-container">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="contact-info glass-card"
                >
                    <h3>Get in Touch</h3>
                    <p>Feel free to reach out for collaborations or just a friendly hello!</p>

                    <div className="info-list">
                        <div className="info-item">
                            <Mail className="accent" />
                            <span>alisunan986@gmail.com</span>
                        </div>
                        <div className="info-item">
                            <Phone className="accent" />
                            <span>+25197 201 1925</span>
                        </div>
                        <div className="info-item">
                            <MapPin className="accent" />
                            <span>Addis Abeba, ETHIOPIA</span>
                        </div>
                    </div>

                    <div className="social-links">
                        <a href="#" className="social-icon"><Globe /></a>
                        <a href="#" className="social-icon"><Code2 /></a>
                        <a href="#" className="social-icon"><Send /></a>
                        <a href="#" className="social-icon"><Smartphone /></a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="contact-form glass-card"
                >
                    <form>
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-full">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

function App() {
    const [loading, setLoading] = useState(true);
    const [isDarkMode, setIsDarkMode] = useState(true);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        // Prevent scrolling during loading
        document.body.style.overflow = 'hidden';
        const timer = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timer);
    }, []);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
        document.body.classList.toggle('light-mode');
    };

    return (
        <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
            {loading && <Loading />}
            <motion.div
                className="cursor-glow"
                style={{
                    left: mousePos.x,
                    top: mousePos.y,
                    opacity: 0.6
                }}
            />
            <motion.div className="scroll-progress" style={{ scaleX }} />

            <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Contact />
            </main>

            <footer className="footer">
                <p>&copy; {new Date().getFullYear()} Sunan Ali. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
