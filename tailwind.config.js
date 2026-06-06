// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        'float-slow': 'floatUp 12s infinite linear',
        'float-medium': 'floatUp 8s infinite linear',
        'float-fast': 'floatUp 5s infinite linear',
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(10vh) scale(0.5)', opacity: '0' },
          '20%': { opacity: '0.8' },
          '80%': { opacity: '0.4' },
          '100%': { transform: 'translateY(-105vh) scale(1.2)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
