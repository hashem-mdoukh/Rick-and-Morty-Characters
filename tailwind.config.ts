import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0066cc',
        success: '#31a24c',
        danger: '#d63031',
      },
    },
  },
  plugins: [],
} satisfies Config;
