import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const Education = () => {
    const { theme } = useTheme();

    const education = [
        {
            degree: 'B.Tech in Computer Science (AIML)',
            institution: 'GITAM University',
            period: '2021 - 2025',
            icon: GraduationCap,
            color: 'from-cyber-blue to-blue-600',
        },
        {
            degree: 'Intermediate (MPC)',
            institution: 'Narayana Junior College, Ongole',
            period: '2019 - 2021',
            icon: BookOpen,
            color: 'from-cyber-green to-green-600',
        },
        {
            degree: 'High School',
            institution: 'Narayana E.M. High School',
            period: '2019',
            icon: Award,
            color: 'from-cyber-purple to-purple-600',
        },
    ];

    return (
        <section id="education" className="section">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Education
                </motion.h2>

                <motion.div
                    variants={staggerContainer(0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="relative"
                >
                    {/* Timeline Line */}
                    <div
                        className={`absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 ${theme === 'dark' ? 'bg-gradient-to-b from-cyber-blue via-cyber-green to-cyber-purple' : 'bg-gradient-to-b from-blue-500 via-green-500 to-purple-500'
                            }`}
                    />

                    <div className="space-y-12">
                        {education.map((edu, index) => (
                            <motion.div
                                key={edu.degree}
                                variants={fadeIn(index % 2 === 0 ? 'right' : 'left', index * 0.15)}
                                className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                                    } flex-row`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.15 + 0.2 }}
                                        className={`w-16 h-16 rounded-full bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-lg`}
                                    >
                                        <edu.icon size={28} className="text-white" />
                                    </motion.div>
                                </div>

                                {/* Content Card */}
                                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-16 pl-24' : 'md:pl-16 pl-24'} md:pl-0`}>
                                    <motion.div
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        className={`glass-card ${theme} rounded-xl p-6 border-2 ${theme === 'dark'
                                                ? 'border-dark-border hover:border-cyber-blue/50'
                                                : 'border-light-border hover:border-cyber-blue/50'
                                            } transition-all duration-300`}
                                    >
                                        {/* Period Badge */}
                                        <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${edu.color} mb-3`}>
                                            <span className="text-white text-sm font-semibold">{edu.period}</span>
                                        </div>

                                        {/* Degree */}
                                        <h3 className="text-xl font-bold mb-2 gradient-text">{edu.degree}</h3>

                                        {/* Institution */}
                                        <p className={`text-base ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                                            {edu.institution}
                                        </p>

                                        {/* Decorative Element */}
                                        <div className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r ${edu.color}`} />
                                    </motion.div>
                                </div>

                                {/* Spacer for desktop */}
                                <div className="hidden md:block w-5/12" />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Academic Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className={`mt-16 p-8 glass-card ${theme} rounded-2xl border ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'
                        } text-center`}
                >
                    <GraduationCap size={48} className="mx-auto mb-4 text-cyber-blue" />
                    <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        Currently pursuing{' '}
                        <span className="gradient-text font-semibold">B.Tech in Computer Science with specialization in AI & ML</span>
                        {' '}from GITAM University
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
