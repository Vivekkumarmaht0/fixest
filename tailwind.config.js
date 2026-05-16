/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1E3A8A', // Deep Blue
          hover: '#2563EB',
        },
        secondary: {
          DEFAULT: '#10B981', // Emerald Green
          hover: '#059669',
        },
        dark: '#0F172A',
        light: '#F3F4F6',
        textHead: '#111827',
        textBody: '#4B5563',
        borderLight: '#E5E7EB',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to right, #1e3a8a, #1d4ed8, #10b981)',
      }
    },
  },
  plugins: [],
}
