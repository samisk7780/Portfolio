import { motion } from 'framer-motion';
import { Code, Database, Wrench, Users } from 'lucide-react';
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiPython, SiGit, SiGithub } from 'react-icons/si';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const Skills = () => {
    const { theme } = useTheme();

    const skillCategories = [
        {
            title: 'Frontend',
            icon: Code,
            color: 'from-cyber-blue to-blue-600',
            skills: [
                { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
                { name: 'CSS', icon: SiCss3, color: '#1572B6' },
                { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
                { name: 'React.js', icon: SiReact, color: '#61DAFB' },
                { name: 'Responsive Design', icon: Code, color: '#00D9FF' },
            ],
        },
        {
            title: 'Backend',
            icon: Database,
            color: 'from-cyber-green to-green-600',
            skills: [
                { name: 'Python', icon: SiPython, color: '#3776AB' },
                { name: 'FastAPI', icon: Database, color: '#009688' },
                { name: 'SQL', icon: Database, color: '#00D9FF' },
            ],
        },
        {
            title: 'Tools',
            icon: Wrench,
            color: 'from-cyber-purple to-purple-600',
            skills: [
                { name: 'Git', icon: SiGit, color: '#F05032' },
                { name: 'GitHub', icon: SiGithub, color: '#181717' },
                { name: 'VS Code', icon: Code, color: '#007ACC' },
            ],
        },
        {
            title: 'Soft Skills',
            icon: Users,
            color: 'from-cyber-pink to-pink-600',
            skills: [
                { name: 'Team Collaboration', icon: Users, color: '#FF006E' },
                { name: 'Problem Solving', icon: Code, color: '#B026FF' },
                { name: 'Critical Thinking', icon: Database, color: '#00D9FF' },
                { name: 'Adaptability', icon: Wrench, color: '#39FF14' },
            ],
        },
    ];

    return (
        <section id="skills" className="section">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Skills & Expertise
                </motion.h2>

                <motion.div
                    variants={staggerContainer(0.1)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 gap-8"
                >
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.title}
                            variants={fadeIn('up', categoryIndex * 0.1)}
                            className={`glass-card ${theme} rounded-2xl p-8 border-2 ${theme === 'dark' ? 'border-dark-border hover:border-cyber-blue/30' : 'border-light-border hover:border-cyber-blue/30'
                                } transition-all duration-300`}
                        >
                            {/* Category Header */}
                            <div className="flex items-center gap-3 mb-6">
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                                    <category.icon size={28} className="text-white" />
                                </div>
                                <h3 className="text-2xl font-bold gradient-text">{category.title}</h3>
                            </div>

                            {/* Skills Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                {category.skills.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: skillIndex * 0.05 }}
                                        whileHover={{ scale: 1.05, y: -5 }}
                                        className={`relative group p-4 rounded-xl ${theme === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'
                                            } transition-all duration-300 cursor-pointer`}
                                    >
                                        {/* Skill Icon */}
                                        <div className="flex flex-col items-center gap-2">
                                            <skill.icon
                                                size={40}
                                                style={{ color: skill.color }}
                                                className="group-hover:scale-110 transition-transform"
                                            />
                                            <span
                                                className={`text-sm font-medium text-center ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                                                    }`}
                                            >
                                                {skill.name}
                                            </span>
                                        </div>

                                        {/* Glow Effect on Hover */}
                                        <motion.div
                                            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                                            style={{
                                                background: `radial-gradient(circle at center, ${skill.color}20, transparent)`,
                                            }}
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Skills Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className={`mt-12 text-center p-8 glass-card ${theme} rounded-2xl border ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'
                        }`}
                >
                    <p className={`text-lg ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                        Continuously learning and expanding my skill set to stay current with{' '}
                        <span className="gradient-text font-semibold">modern web development trends</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
