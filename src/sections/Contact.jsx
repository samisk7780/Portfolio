import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
    const { theme } = useTheme();

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email',
            value: 'skmdsami17@gmail.com',
            href: 'mailto:skmdsami17@gmail.com',
            color: 'from-cyber-blue to-blue-600',
        },
        {
            icon: Phone,
            title: 'Phone',
            value: '+91 9392646350',
            href: 'tel:+919392646350',
            color: 'from-cyber-green to-green-600',
        },
        {
            icon: MapPin,
            title: 'Location',
            value: 'Ongole, India',
            href: '#',
            color: 'from-cyber-purple to-purple-600',
        },
    ];

    const socialLinks = [
        {
            icon: Github,
            name: 'GitHub',
            href: 'https://github.com/skmdsami',
            color: 'hover:text-cyber-blue',
        },
        {
            icon: Linkedin,
            name: 'LinkedIn',
            href: 'https://www.linkedin.com/in/mohammad-sami-shaik-4186b6248/',
            color: 'hover:text-cyber-green',
        },
    ];

    return (
        <section id="contact" className="section">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Get In Touch
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`text-center text-lg mb-12 max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                        }`}
                >
                    I'm always open to new opportunities and collaborations. Feel free to reach out!
                </motion.p>

                {/* Contact Cards */}
                <motion.div
                    variants={staggerContainer(0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6 mb-12"
                >
                    {contactInfo.map((contact, index) => (
                        <motion.a
                            key={contact.title}
                            href={contact.href}
                            variants={fadeIn('up', index * 0.15)}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group"
                        >
                            <div
                                className={`glass-card ${theme} rounded-2xl p-6 border-2 text-center ${theme === 'dark'
                                    ? 'border-dark-border hover:border-cyber-blue/50'
                                    : 'border-light-border hover:border-cyber-blue/50'
                                    } transition-all duration-300`}
                            >
                                {/* Icon */}
                                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${contact.color} mb-4`}>
                                    <contact.icon size={32} className="text-white" />
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-bold mb-2 gradient-text">{contact.title}</h3>

                                {/* Value */}
                                <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'} break-all`}>
                                    {contact.value}
                                </p>
                            </div>
                        </motion.a>
                    ))}
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className={`p-8 glass-card ${theme} rounded-2xl border ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'
                        }`}
                >
                    <h3 className="text-2xl font-bold text-center mb-6 gradient-text">Connect With Me</h3>
                    <div className="flex items-center justify-center gap-6">
                        {socialLinks.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.6 + index * 0.1 }}
                                whileHover={{ scale: 1.2, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                                className={`p-4 glass-card ${theme} rounded-xl border ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'
                                    } ${social.color} transition-all`}
                            >
                                <social.icon size={32} />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 text-center"
                >
                    <motion.a
                        href="mailto:skmdsami17@gmail.com"
                        className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-semibold rounded-lg glow-button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Send size={20} />
                        <span>Send Me a Message</span>
                    </motion.a>
                </motion.div>
            </div>

            {/* Footer */}
            <motion.footer
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className={`mt-20 pt-8 border-t ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'} text-center`}
            >
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    © 2025 Shaik Mohammad Sami. All rights reserved.
                </p>
                <p className={`text-sm mt-2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'}`}>
                    Built with <span className="text-cyber-blue">React</span>, <span className="text-cyber-green">Tailwind CSS</span>, and{' '}
                    <span className="text-cyber-purple">Framer Motion</span>
                </p>
            </motion.footer>
        </section>
    );
};

export default Contact;
