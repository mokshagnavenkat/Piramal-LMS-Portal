/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        display: ['"Jost"', '"Open Sans"', 'sans-serif'],
      },
      colors: {
        plu: {
          orange: '#e85c0f',
          coral: '#e45c44',
          navy: '#29363d',
          slate: '#525d69',
          blue: '#1a5799',
          link: '#187ba0',
          primary: '#007bff',
          scroll: '#236eb6',
          crimson: '#8b0000',
          mandatory: '#9e0b0f',
          teal: '#17a2b8',
          success: '#28a745',
          warning: '#ffc107',
          danger: '#dc3545',
          canvas: '#f1f2f5',
          surface: '#fdfdfd',
        },
        dark: {
          common: '#121212',
          header: '#282828',
          aside: '#1C1C1C',
          card: '#414141',
          event: '#292929',
          border: '#2A2A2A',
          hover: '#333333',
          blueBorder: '#31A6FF',
          btnSecondary: '#3EA6FF',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.15)',
        cardHover: '1px 1px 14px rgba(0, 0, 0, 0.30)',
        header: '0 1px 4px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
};
