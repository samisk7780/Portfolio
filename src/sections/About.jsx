import { motion } from 'framer-motion';
import { Target, Code2, Rocket } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const About = () => {
    const { theme } = useTheme();

    return (
        <section id="about" className="section">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    About Me
                </motion.h2>

                <motion.div
                    variants={staggerContainer(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-8"
                >
                    {/* Technical Summary Card */}
                    <motion.div
                        variants={fadeIn('right', 0.2)}
                        className={`glass-card ${theme} rounded-2xl p-8 border-2 ${theme === 'dark' ? 'border-dark-border hover:border-cyber-blue/50' : 'border-light-border hover:border-cyber-blue/50'
                            } transition-all duration-300`}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-blue to-cyber-purple">
                                <Code2 size={28} className="text-white" />
                            </div>
                            <h3 className="text-2xl font-bold gradient-text">Technical Summary</h3>
                        </div>
                        <p className={`text-base leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            I am a motivated and skilled <span className="text-cyber-blue font-semibold">Full-Stack Developer</span> with strong expertise in HTML, CSS, JavaScript, and React.js, and hands-on experience building backend services using Python (FastAPI) and SQL.
                        </p>
                        <p className={`text-base leading-relaxed mt-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            I primarily focus on creating <span className="text-cyber-green font-semibold">intuitive, high-performance front-end interfaces</span> while seamlessly integrating them with scalable backend APIs.
                        </p>
                        <p className={`text-base leading-relaxed mt-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            Passionate about modern web development, I thrive in collaborative environments and consistently deliver high-quality, maintainable solutions through problem-solving and adaptability.
                        </p>
                    </motion.div>

                    {/* Objective Card */}
                    <motion.div
                        variants={fadeIn('left', 0.4)}
                        className={`glass-card ${theme} rounded-2xl p-8 border-2 ${theme === 'dark' ? 'border-dark-border hover:border-cyber-purple/50' : 'border-light-border hover:border-cyber-purple/50'
                            } transition-all duration-300`}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-purple to-cyber-pink">
                                <Target size={28} className="text-white" />
                            </div>
                            <h3 className="text-2xl font-bold gradient-text">Professional Objective</h3>
                        </div>
                        <p className={`text-base leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                            A flexible and fast-learning developer with strong skills in{' '}
                            <span className="text-cyber-blue font-semibold">React.js</span>,{' '}
                            <span className="text-cyber-green font-semibold">Python (FastAPI)</span>, and{' '}
                            <span className="text-cyber-purple font-semibold">SQL</span>, ready to adapt quickly to diverse development roles and contribute effectively in dynamic environments.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
                                <div className="text-3xl font-bold gradient-text">3+</div>
                                <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Projects</div>
                            </div>
                            <div className={`p-4 rounded-xl ${theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>
                                <div className="text-3xl font-bold gradient-text">10+</div>
                                <div className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Technologies</div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Core Values */}
                <motion.div
                    variants={staggerContainer(0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6 mt-12"
                >
                    {[
                        { icon: Rocket, title: 'Fast Learner', desc: 'Quickly adapt to new technologies and frameworks' },
                        { icon: Code2, title: 'Clean Code', desc: 'Write maintainable and scalable solutions' },
                        { icon: Target, title: 'Problem Solver', desc: 'Critical thinking and effective solutions' },
                    ].map((value, index) => (
                        <motion.div
                            key={value.title}
                            variants={fadeIn('up', index * 0.15)}
                            className={`glass-card ${theme} rounded-xl p-6 text-center border ${theme === 'dark' ? 'border-dark-border hover:border-cyber-blue/30' : 'border-light-border hover:border-cyber-blue/30'
                                } transition-all duration-300 hover:scale-105`}
                        >
                            <div className="inline-block p-4 rounded-full bg-gradient-to-br from-cyber-blue to-cyber-purple mb-4">
                                <value.icon size={32} className="text-white" />
                            </div>
                            <h4 className="text-xl font-bold mb-2 gradient-text">{value.title}</h4>
                            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{value.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
