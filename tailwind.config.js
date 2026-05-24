export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 80px rgba(32, 103, 211, 0.14)',
      },
      colors: {
        brand: {
          50: '#eef5ff',
          100: '#dbe7ff',
          200: '#b8d0ff',
          300: '#84a9ff',
          400: '#4f7dff',
          500: '#3158f6',
          600: '#1f42d4',
          700: '#1d3db4',
          800: '#1b3390',
          900: '#16275a',
        },
      },
      backgroundImage: {
        'gradient-cyan': 'radial-gradient(circle at top left, rgba(56, 189, 248, 0.24), transparent 30%), radial-gradient(circle at bottom right, rgba(59, 130, 246, 0.16), transparent 25%)',
      },
    },
  },
  plugins: [],
};
