import { motion } from 'framer-motion';
import { Award, Brain, Code, BookOpen } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const Certifications = () => {
    const { theme } = useTheme();

    const certifications = [
        {
            title: 'AICTE Approved Virtual Internship',
            subtitle: 'Artificial Intelligence & Machine Learning',
            icon: Brain,
            color: 'from-cyber-blue to-blue-600',
        },
        {
            title: 'Coursera',
            subtitle: 'Python Programming',
            icon: Code,
            color: 'from-cyber-green to-green-600',
        },
        {
            title: 'Coursera',
            subtitle: 'C Programming',
            icon: BookOpen,
            color: 'from-cyber-purple to-purple-600',
        },
    ];

    return (
        <section id="certifications" className="section">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Certifications
                </motion.h2>

                <motion.div
                    variants={staggerContainer(0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.title + cert.subtitle}
                            variants={fadeIn('up', index * 0.15)}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative"
                        >
                            <div
                                className={`glass-card ${theme} rounded-2xl p-8 border-2 h-full flex flex-col items-center text-center ${theme === 'dark'
                                        ? 'border-dark-border hover:border-cyber-blue/50'
                                        : 'border-light-border hover:border-cyber-blue/50'
                                    } transition-all duration-300`}
                            >
                                {/* Icon */}
                                <motion.div
                                    initial={{ scale: 0, rotate: -180 }}
                                    whileInView={{ scale: 1, rotate: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15 + 0.2, type: 'spring' }}
                                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-2xl transition-shadow`}
                                >
                                    <cert.icon size={40} className="text-white" />
                                </motion.div>

                                {/* Title */}
                                <h3 className="text-xl font-bold mb-2 gradient-text">{cert.title}</h3>

                                {/* Subtitle */}
                                <p className={`text-base mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {cert.subtitle}
                                </p>

                                {/* Badge */}
                                <div className={`mt-auto inline-flex items-center gap-2 px-4 py-2 rounded-full ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'
                                    }`}>
                                    <Award size={16} className="text-cyber-blue" />
                                    <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                        Certified
                                    </span>
                                </div>

                                {/* Glow Effect */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                                    style={{
                                        background: `radial-gradient(circle at 50% 0%, ${cert.color.includes('blue')
                                                ? 'rgba(0,217,255,0.1)'
                                                : cert.color.includes('green')
                                                    ? 'rgba(57,255,20,0.1)'
                                                    : 'rgba(176,38,255,0.1)'
                                            }, transparent 70%)`,
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Additional Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className={`mt-12 p-8 glass-card ${theme} rounded-2xl border ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'
                        } text-center`}
                >
                    <Award size={48} className="mx-auto mb-4 text-cyber-blue" />
                    <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        Committed to{' '}
                        <span className="gradient-text font-semibold">continuous learning</span>
                        {' '}and professional development through industry-recognized certifications
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Certifications;
