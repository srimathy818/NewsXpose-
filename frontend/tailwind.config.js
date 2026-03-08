/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium Brown & Beige Theme
        primary: {
          DEFAULT: '#6B3E2E',
          50: '#FAF6F2',
          100: '#F5E9E2',
          200: '#E8D4C8',
          300: '#D4B5A3',
          400: '#A47860',
          500: '#6B3E2E',
          600: '#5A3426',
          700: '#4A2B1F',
          800: '#3A2218',
          900: '#2A1912',
        },
        accent: {
          DEFAULT: '#FF8C42',
          50: '#FFF4ED',
          100: '#FFE8D9',
          200: '#FFCFB3',
          300: '#FFB088',
          400: '#FF8C42',
          500: '#FF7A2E',
          600: '#F56B1F',
          700: '#E05A15',
          800: '#B84A12',
          900: '#8F3A0E',
        },
        neutral: {
          50: '#FAF6F2',
          100: '#F2E8E3',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#1E1E1E',
        },
        // Semantic colors
        success: '#10b981',
        danger: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6',
        // Premium Background Palette
        cream: {
          50: '#FFFBF7',
          100: '#FFF7F2', // Lightest
          200: '#FFEDE3', // Peach
        },
      },
      backgroundImage: {
        'premium-gradient': 'linear-gradient(to bottom, #FFF7F2, #FFEDE3, #FFFFFF)',
        'hero-glow': 'radial-gradient(circle at 50% 0%, rgba(255, 140, 66, 0.15) 0%, rgba(255, 255, 255, 0) 70%)',
        'mesh': 'radial-gradient(at 0% 0%, hsla(28,100%,74%,0.1) 0px, transparent 50%), radial-gradient(at 100% 0%, hsla(28,100%,74%,0.1) 0px, transparent 50%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
        body: ['Inter', 'Open Sans', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(107, 62, 46, 0.08)',
        'soft-md': '0 4px 12px rgba(107, 62, 46, 0.1)',
        'soft-lg': '0 8px 24px rgba(107, 62, 46, 0.12)',
        'soft-xl': '0 12px 32px rgba(107, 62, 46, 0.15)',
        'glow': '0 0 20px rgba(255, 140, 66, 0.3)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
