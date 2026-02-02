// Framer Motion animation variants

export const fadeIn = (direction = 'up', delay = 0) => ({
    hidden: {
        y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
        x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
        opacity: 0,
    },
    show: {
        y: 0,
        x: 0,
        opacity: 1,
        transition: {
            type: 'spring',
            duration: 1.2,
            delay,
        },
    },
});

export const slideIn = (direction = 'left', delay = 0) => ({
    hidden: {
        x: direction === 'left' ? '-100%' : direction === 'right' ? '100%' : 0,
        y: direction === 'up' ? '100%' : direction === 'down' ? '-100%' : 0,
    },
    show: {
        x: 0,
        y: 0,
        transition: {
            type: 'spring',
            duration: 1,
            delay,
        },
    },
});

export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
    hidden: {},
    show: {
        transition: {
            staggerChildren,
            delayChildren,
        },
    },
});

export const scaleIn = (delay = 0) => ({
    hidden: {
        scale: 0,
        opacity: 0,
    },
    show: {
        scale: 1,
        opacity: 1,
        transition: {
            type: 'spring',
            duration: 0.8,
            delay,
        },
    },
});

export const textVariant = (delay = 0) => ({
    hidden: {
        y: 50,
        opacity: 0,
    },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            type: 'spring',
            duration: 1.25,
            delay,
        },
    },
});

export const hoverScale = {
    scale: 1.05,
    transition: {
        duration: 0.3,
    },
};

export const tapScale = {
    scale: 0.95,
};
