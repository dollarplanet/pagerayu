module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {

      fontFamily: {
        inknut: ['InknutAntiqua', 'sans-serif'],
        albert: ['AlbertSans', 'sans-serif'],
        irish: ['IrishGrover', 'sans-serif'],
      },

      keyframes: {
        heartbeat: {
          '0%': {
            animationTimingFunction: 'ease-out',
            transform: 'scale(1)',
            transformOrigin: 'center center',
          },
          '10%': {
            animationTimingFunction: 'ease-in',
            transform: 'scale(0.91)',
          },
          '17%': {
            animationTimingFunction: 'ease-out',
            transform: 'scale(0.98)',
          },
          '33%': {
            animationTimingFunction: 'ease-in',
            transform: 'scale(0.87)',
          },
          '45%': {
            animationTimingFunction: 'ease-out',
            transform: 'scale(1)',
          },
        },
      },

      animation: {
        heartbeat: "heartbeat 3s ease-in-out 0s infinite"
      }
    },
  },
}