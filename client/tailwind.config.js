export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                background: 'rgb(var(--background) / <alpha-value>)',
                foreground: 'rgb(var(--text-primary) / <alpha-value>)',
                surface: {
                    DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
                    muted: 'rgb(var(--surface-muted) / <alpha-value>)',
                    elevated: 'rgb(var(--surface-elevated) / <alpha-value>)',
                },
                card: {
                    DEFAULT: 'rgb(var(--surface) / <alpha-value>)',
                    foreground: 'rgb(var(--text-primary) / <alpha-value>)',
                },
                muted: {
                    DEFAULT: 'rgb(var(--surface-muted) / <alpha-value>)',
                    foreground: 'rgb(var(--text-secondary) / <alpha-value>)',
                },
                primary: {
                    DEFAULT: 'rgb(var(--text-primary) / <alpha-value>)',
                    foreground: 'rgb(var(--background) / <alpha-value>)',
                    muted: 'rgb(var(--text-muted) / <alpha-value>)',
                },
                secondary: {
                    DEFAULT: 'rgb(var(--text-secondary) / <alpha-value>)',
                    foreground: 'rgb(var(--text-primary) / <alpha-value>)',
                    muted: 'rgb(var(--text-secondary-muted) / <alpha-value>)',
                },
                accent: {
                    DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
                    foreground: 'rgb(var(--accent-text) / <alpha-value>)',
                    hover: 'rgb(var(--accent-hover) / <alpha-value>)',
                    solid: 'rgb(var(--accent-solid) / <alpha-value>)',
                    'solid-hover': 'rgb(var(--accent-solid-hover) / <alpha-value>)',
                    subtle: 'rgb(var(--accent-subtle) / <alpha-value>)',
                    text: 'rgb(var(--accent-text) / <alpha-value>)',
                },
                border: {
                    DEFAULT: 'rgb(var(--border) / <alpha-value>)',
                    subtle: 'rgb(var(--border-subtle) / <alpha-value>)',
                    highlight: 'rgb(var(--border-highlight) / <alpha-value>)',
                },
                destructive: {
                    DEFAULT: 'rgb(var(--destructive) / <alpha-value>)',
                    foreground: 'rgb(var(--destructive-foreground) / <alpha-value>)',
                },
                success: { DEFAULT: '#22C55E', light: '#16A34A' },
                warning: '#F59E0B',
            },
            fontFamily: {
                sans: ['"Geist"', 'system-ui', 'sans-serif'],
                heading: ['"Geist"', 'system-ui', 'sans-serif'],
                display: ['"Geist"', 'system-ui', 'sans-serif'],
                body: ['"Geist"', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace'],
            },
            borderRadius: {
                lg: '0.75rem',
                md: '0.5rem',
                sm: '0.25rem',
            },
            boxShadow: {
                glow: '0 0 35px -5px rgb(var(--accent) / 0.15)',
                'glow-lg': '0 0 50px -10px rgb(var(--accent) / 0.25)',
            },
            backdropBlur: { xs: '2px' },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                float: 'float 6s ease-in-out infinite',
                'spin-slow': 'spin 8s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
        },
    },
    plugins: [],
};
