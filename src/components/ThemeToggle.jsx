import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <motion.button
            onClick={toggleTheme}
            className="relative w-14 h-14 rounded-full flex items-center justify-center glass-card dark light overflow-hidden group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle theme"
        >
            <motion.div
                initial={false}
                animate={{
                    rotate: theme === 'dark' ? 0 : 180,
                }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="relative"
            >
                {theme === 'dark' ? (
                    <Moon className="w-6 h-6 text-cyber-blue" />
                ) : (
                    <Sun className="w-6 h-6 text-yellow-500" />
                )}
            </motion.div>

            {/* Glow effect */}
            <motion.div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                    background: theme === 'dark'
                        ? 'radial-gradient(circle, rgba(0,217,255,0.2) 0%, transparent 70%)'
                        : 'radial-gradient(circle, rgba(255,193,7,0.2) 0%, transparent 70%)',
                }}
            />
        </motion.button>
    );
};

export default ThemeToggle;
