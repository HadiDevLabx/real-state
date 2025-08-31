/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
  // Primary Colors
  'primary': '#111111', // Black
  'primary-50': '#F5F5F5', // Very light gray
  'primary-100': '#E5E5E5', // Light gray
  'primary-500': '#737373', // Medium gray
  'primary-700': '#333333', // Dark gray
  'primary-900': '#000000', // Pure black

  // Secondary Colors
  'secondary': '#222222', // Neutral dark gray
  'secondary-100': '#F3F4F6', // Very light gray
  'secondary-200': '#E5E7EB', // Light gray
  'secondary-300': '#D1D5DB', // Medium gray
  'secondary-600': '#4B5563', // Dark gray
  'secondary-700': '#1F2937', // Very dark gray

  // Accent Colors
  'accent': '#F59E42', // Vibrant orange
  'accent-100': '#FFF7ED', // Light orange
  'accent-500': '#FB923C', // Medium orange
  'accent-600': '#EA580C', // Dark orange

  // Background Colors
  'background': '#F8FAFC', // Soft gray
  'surface': '#FFFFFF', // Pure white

  // Text Colors
  'text-primary': '#1E293B', // Near-black
  'text-secondary': '#6B7280', // Medium gray

  // Status Colors
  'success': '#22C55E', // Green
  'success-100': '#DCFCE7', // Light green
  'success-500': '#4ADE80', // Medium green

  'warning': '#FACC15', // Yellow
  'warning-100': '#FEF9C3', // Light yellow
  'warning-500': '#FDE047', // Medium yellow

  'error': '#EF4444', // Red
  'error-100': '#FEE2E2', // Light red
  'error-500': '#F87171', // Medium red

  // Border Colors
  'border': '#E5E7EB', // Light border
  'border-focus': '#111111', // Focus border color - black
      },
      fontFamily: {
        'heading': ['Inter', 'system-ui', 'sans-serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
        'caption': ['Inter', 'system-ui', 'sans-serif'],
        'data': ['JetBrains Mono', 'Consolas', 'Monaco', 'monospace'],
      },
      fontWeight: {
        'normal': '400',
        'medium': '500',
        'semibold': '600',
        'bold': '700',
      },
      borderRadius: {
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      animation: {
        'skeleton': 'skeleton-loading 1.5s ease-in-out infinite',
        'toast-slide': 'toast-slide-in 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        'micro-scale': 'micro-scale 200ms ease-out',
      },
      keyframes: {
        'skeleton-loading': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'toast-slide-in': {
          'from': { 
            transform: 'translateX(100%)',
            opacity: '0'
          },
          'to': { 
            transform: 'translateX(0)',
            opacity: '1'
          },
        },
        'micro-scale': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      zIndex: {
        'header': '1000',
        'dropdown': '1010',
        'sidebar': '1005',
        'mobile-menu': '1020',
        'modal': '1030',
        'overlay': '1025',
      },
      boxShadow: {
        'elevation-1': '0 2px 4px rgba(0, 0, 0, 0.05)',
        'elevation-2': '0 4px 8px rgba(0, 0, 0, 0.08)',
        'elevation-3': '0 8px 16px rgba(0, 0, 0, 0.1)',
        'elevation-4': '0 16px 24px rgba(0, 0, 0, 0.12)',
        'elevation-5': '0 24px 32px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}