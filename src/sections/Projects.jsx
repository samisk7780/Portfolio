import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { fadeIn, staggerContainer } from '../utils/animations';
import { useTheme } from '../context/ThemeContext';

const Projects = () => {
    const { theme } = useTheme();

    const projects = [
        {
            title: 'Personal Portfolio Website',
            description: 'Developed a fully responsive portfolio website to showcase projects, skills, and resume. Integrated dark/light mode toggle, smooth scroll navigation, and subtle animations for better user experience.',
            tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'GitHub Pages'],
            gradient: 'from-cyber-blue to-blue-600',
            link: '#',
            github: '#',
        },
        {
            title: 'E-Commerce Web App',
            description: 'Created a front-end e-commerce platform with product browsing, filtering, and shopping cart features. Implemented reusable React components, client-side routing, and responsive design ensuring compatibility across all devices.',
            tech: ['React.js', 'CSS Modules', 'React Router', 'Context API'],
            gradient: 'from-cyber-green to-green-600',
            link: '#',
            github: '#',
        },
        {
            title: 'Task Management Dashboard',
            description: 'Worked collaboratively in a 4-member team to design a real-time task management dashboard. Integrated Firebase authentication, live data synchronization, and performance tracking charts. Focused on creating modular UI components and maintaining responsive layouts.',
            tech: ['Angular.js', 'Firebase', 'TypeScript', 'Chart.js'],
            gradient: 'from-cyber-purple to-purple-600',
            link: '#',
            github: '#',
        },
    ];

    return (
        <section id="projects" className="section">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Featured Projects
                </motion.h2>

                <motion.div
                    variants={staggerContainer(0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            variants={fadeIn('up', index * 0.15)}
                            whileHover={{ y: -10 }}
                            className="group relative"
                        >
                            <div
                                className={`glass-card ${theme} rounded-2xl p-6 border-2 h-full flex flex-col ${theme === 'dark'
                                    ? 'border-dark-border hover:border-cyber-blue/50'
                                    : 'border-light-border hover:border-cyber-blue/50'
                                    } transition-all duration-300`}
                            >
                                {/* Project Header */}
                                <div className="mb-4">
                                    <div className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${project.gradient} mb-3`}>
                                        <span className="text-white font-semibold text-sm">Project {index + 1}</span>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 gradient-text">{project.title}</h3>
                                </div>

                                {/* Project Description */}
                                <p className={`text-sm mb-6 flex-grow leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                                    }`}>
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="mb-6">
                                    <h4 className={`text-xs font-semibold mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                                        }`}>
                                        Technologies:
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${theme === 'dark'
                                                    ? 'bg-white/10 text-cyber-blue'
                                                    : 'bg-black/10 text-cyber-blue'
                                                    }`}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Project Links */}
                                <div className="flex gap-4">
                                    <motion.a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${project.gradient} text-white font-medium`}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <ExternalLink size={16} />
                                        <span>View</span>
                                    </motion.a>
                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`px-4 py-2 rounded-lg glass-card ${theme} border ${theme === 'dark' ? 'border-dark-border' : 'border-light-border'
                                            }`}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <Github size={20} className="text-cyber-blue" />
                                    </motion.a>
                                </div>

                                {/* Glow Effect */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"
                                    style={{
                                        background: `radial-gradient(circle at 50% 0%, ${project.gradient.includes('blue') ? 'rgba(0,217,255,0.1)' : project.gradient.includes('green') ? 'rgba(57,255,20,0.1)' : 'rgba(176,38,255,0.1)'}, transparent 70%)`,
                                    }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* More Projects CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-12 text-center"
                >
                    <motion.a
                        href="https://github.com/skmdsami"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-8 py-4 rounded-lg glass-card ${theme} border-2 ${theme === 'dark' ? 'border-dark-border hover:border-cyber-blue' : 'border-light-border hover:border-cyber-blue'
                            } font-semibold transition-all`}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Github size={20} />
                        <span>View More on GitHub</span>
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
