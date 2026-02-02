import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, MapPin, Download, ArrowDown } from 'lucide-react';
import { fadeIn, textVariant } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
    const { theme } = useTheme();

    const socialLinks = [
        { icon: Github, href: 'https://github.com/skmdsami', label: 'GitHub' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/mohammad-sami-shaik-4186b6248/', label: 'LinkedIn' },
        { icon: Mail, href: 'mailto:skmdsami17@gmail.com', label: 'Email' },
    ];

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Animated Background */}
            <div className="absolute inset-0 -z-10">
                {/* Floating Particles */}
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: Math.random() * 6 + 2 + 'px',
                            height: Math.random() * 6 + 2 + 'px',
                            left: Math.random() * 100 + '%',
                            top: Math.random() * 100 + '%',
                            background: `rgba(${Math.random() > 0.5 ? '0, 217, 255' : '176, 38, 255'}, ${Math.random() * 0.5 + 0.2})`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, Math.random() * 20 - 10, 0],
                            opacity: [0.2, 0.8, 0.2],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: Math.random() * 2,
                        }}
                    />
                ))}

                {/* Gradient Orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-3xl animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-purple/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    variants={textVariant(0)}
                    initial="hidden"
                    animate="show"
                    className="mb-6"
                >
                    <motion.p
                        className={`text-lg md:text-xl mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        Hi, I'm
                    </motion.p>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
                        <span className="gradient-text">SHAIK MOHAMMAD SAMI</span>
                    </h1>
                    <motion.div
                        className="flex flex-wrap items-center justify-center gap-4 text-sm md:text-base"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <span className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            <MapPin size={18} className="text-cyber-blue" />
                            Ongole, India
                        </span>
                        <span className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            <Phone size={18} className="text-cyber-green" />
                            +91 9392646350
                        </span>
                        <span className={`flex items-center gap-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            <Mail size={18} className="text-cyber-purple" />
                            skmdsami17@gmail.com
                        </span>
                    </motion.div>
                </motion.div>

                <motion.p
                    variants={fadeIn('up', 0.6)}
                    initial="hidden"
                    animate="show"
                    className={`text-xl md:text-2xl lg:text-3xl max-w-4xl mx-auto mb-8 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                        }`}
                >
                    Full-Stack Developer specializing in{' '}
                    <span className="text-cyber-blue font-semibold">React.js</span>,{' '}
                    <span className="text-cyber-green font-semibold">Python (FastAPI)</span>, and{' '}
                    <span className="text-cyber-purple font-semibold">SQL</span>
                </motion.p>

                <motion.p
                    variants={fadeIn('up', 0.8)}
                    initial="hidden"
                    animate="show"
                    className={`text-base md:text-lg max-w-3xl mx-auto mb-12 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}
                >
                    Passionate about creating intuitive, high-performance interfaces and building scalable backend solutions
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    variants={fadeIn('up', 1)}
                    initial="hidden"
                    animate="show"
                    className="flex flex-wrap items-center justify-center gap-4 mb-12"
                >
                    <motion.a
                        href="#contact"
                        className="px-8 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-semibold rounded-lg glow-button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Get In Touch
                    </motion.a>
                    <motion.a
                        href="#projects"
                        className={`px-8 py-4 glass-card ${theme} border font-semibold rounded-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                            }`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        View Projects
                    </motion.a>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    variants={fadeIn('up', 1.2)}
                    initial="hidden"
                    animate="show"
                    className="flex items-center justify-center gap-4"
                >
                    {socialLinks.map((social, index) => (
                        <motion.a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-3 glass-card ${theme} rounded-full hover:scale-110 transition-transform`}
                            whileHover={{ y: -5 }}
                            aria-label={social.label}
                        >
                            <social.icon size={24} className="text-cyber-blue" />
                        </motion.a>
                    ))}
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ArrowDown size={32} className="text-cyber-blue opacity-50" />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
