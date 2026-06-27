// For compatibility with requested build configurations.
// Actual theme extension is handled directly in src/index.css via modern Tailwind CSS v4.
import type { Config } from 'tailwindcss';

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#00CF31',
          forest: '#009F27',
          lime: '#A6F750',
          mint: '#E7FFE9'
        },
        accent: {
          sky: '#6BD8FF',
          sun: '#FFD84D',
          orange: '#FF8A3D',
          purple: '#8A6CFF',
          pink: '#FF6BB5'
        },
        bg: {
          main: '#FFFFFF',
          soft: '#F6FFF7',
          card: '#FCFCFC'
        }
      },
      borderRadius: {
        card: '24px',
        pill: '9999px'
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
} satisfies Config;
