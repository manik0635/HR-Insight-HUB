/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        corporate: {
          dark: '#111827',     // Main background dark
          surface: '#1F2937',  // Card background dark
          border: '#374151',   // Border color dark
          text: '#F9FAFB',     // Main text dark
          blue: '#3B82F6',     // Primary Corporate Blue
          blueHover: '#2563EB',
          accent: '#60A5FA',   // Secondary Accent Blue
          lightBg: '#FCF6F0',  // Luxurious warm-cream Livo background
          lightSurface: '#FFFFFF', // L Crisp white card surface
          lightBorder: '#F3EBE5',  // Soft luxurious warm border
          lightText: '#1E1E1E'     // Elegant Charcoal Black typography
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif']
      }
    },
  },
  plugins: [],
}
