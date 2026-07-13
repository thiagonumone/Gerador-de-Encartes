/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores principais do tema
        'encarte': {
          cyan: '#00ffff',      // Cor dos slots/grade
          red: '#ff0000',       // Cor de preços/promoções
          yellow: '#ffd700',    // Cor de destaque/ofertas
          green: '#22c55e',     // Cor de economia/sucesso
          blue: '#3b82f6',      // Cor primária da interface
          dark: '#1e293b',      // Fundo escuro
          light: '#f8fafc',     // Fundo claro
        },
        // Cores semânticas
        'price': {
          main: '#dc2626',      // Vermelho preço
          highlight: '#fbbf24', // Amarelo destaque
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        price: ['Oswald', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'slot-gap': '25px',     // Gap padrão entre slots
        'margin-top': '340px',  // Margem superior para cabeçalho
        'margin-bottom': '160px', // Margem inferior para rodapé
        'margin-side': '20px',  // Margens laterais
      },
      screens: {
        'print': {'raw': 'print'},
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      }
    },
  },
  plugins: [],
}

