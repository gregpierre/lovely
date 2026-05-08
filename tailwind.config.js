/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        soc: {
          bg: '#090b10',
          bgSoft: '#0d1117',
          panel: '#0f131b',
          panelLight: '#161b24',
          green: '#8fbf7f',
          blue: '#7f9fce',
          amber: '#c8a66a',
          red: '#c9707f'
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Share Tech Mono"', 'monospace']
      },
      boxShadow: {
        green: '0 0 14px rgba(143,191,127,0.14)',
        blue: '0 0 14px rgba(127,159,206,0.14)',
        red: '0 0 18px rgba(201,112,127,0.18)'
      }
    }
  },
  plugins: []
};
