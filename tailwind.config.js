/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Bảng màu Việt Nam hiện đại
        jade: {
          50: '#f0f9f6',
          100: '#daf2ea',
          200: '#b8e6d8',
          300: '#81C8B3', // Xanh ngọc mềm - màu chính
          400: '#5eb89d',
          500: '#3d9d82',
          600: '#2C6450', // Xanh đậm điểm nhấn
          700: '#265641',
          800: '#214535',
          900: '#1d3a2d',
        },
        cream: {
          50: '#fdfcfa',
          100: '#F8F5EC', // Kem nhạt - nền chính
          200: '#f5efe0',
          300: '#ede4cc',
          400: '#e3d3b0',
          500: '#d4bc8f',
          600: '#c5a77a',
          700: '#b89565',
          800: '#9a7d56',
          900: '#7d6649',
        },
        wood: {
          50: '#faf7f3',
          100: '#f4ede3',
          200: '#e8d9c5',
          300: '#dcc5a7',
          400: '#cfb089',
          500: '#B58B60', // Nâu gỗ tre
          600: '#9f7854',
          700: '#876549',
          800: '#6f533d',
          900: '#5a4332',
        }
      },
      animation: {
        'fadeIn': 'fadeIn 0.6s ease-in',
        'slideUp': 'slideUp 0.5s ease-out',
        'scaleIn': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      },
      borderRadius: {
        'xl': '20px',
        '2xl': '24px',
        '3xl': '28px',
      },
      backgroundImage: {
        'bamboo-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%2381C8B3\" fill-opacity=\"0.03\"%3E%3Cpath d=\"M30 0v30H0v-1.5C0 12.9 12.9 0 28.5 0H30zm0 60V30h30v1.5C60 47.1 47.1 60 31.5 60H30z\"/%3E%3C/g%3E%3C/svg%3E')",
      }
    },
  },
  plugins: [],
}

