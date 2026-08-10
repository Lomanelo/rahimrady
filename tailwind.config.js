/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0908',
        coal: '#14110e',
        smoke: '#1e1a16',
        cream: '#f0e9dc',
        dune: '#8f867a',
        ember: '#ff5a1f',
        amber: '#ffa24b',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
}
