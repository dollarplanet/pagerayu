module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      height: {
        "view": ["100vh", "100dvh"],
      },
      scale: {
        flip: '-1',
      },
      width: {
        "10%": "10%",
        "20%": "20%",
        "30%": "30%",
        "40%": "40%",
        "50%": "50%",
        "60%": "60%",
        "70%": "70%",
        "80%": "80%",
        "90%": "90%",
      },
      zIndex: {
        '1': '1',
      },
      fontFamily: {
        inknut: ['InknutAntiqua', 'sans-serif'],
        albert: ['AlbertSans', 'sans-serif'],
        irish: ['IrishGrover', 'sans-serif'],
        greatVibes: ['GreatVibes', 'sans-serif'],
        luckiestGuy: ['LuckiestGuy', 'sans-serif'],
      },
      fontSize: {
        "xxs": ["0.4rem", "0.5rem"],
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

        rotateFast: {
          '0%': {
            transform: 'rotate(0deg)',
          },
          '100%': {
            transform: 'rotate(360deg)',
          },
        },

        slideInTop: {
          "0%": {
            opacity: "0",
            transform: "translateY(-250px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        slideInBottom: {
          "0%": {
            opacity: "0",
            transform: "translateY(250px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        slideInLeft: {
          "0%": {
            opacity: "0",
            transform: "translateX(250px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },

        slideInRight: {
          "0%": {
            opacity: "0",
            transform: "translateX(-250px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },

        fadeIn: {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },

        fadeIn: {
          '0%': {
            opacity: '0',
          },
          '100%': {
            opacity: '1',
          },
        },

        shakeRotate: {
          '0%': {
            transform: 'rotate(0deg)',
            transformOrigin: '50% 50%',
          },
          '10%': {
            transform: 'rotate(2deg)',
          },
          '20%, 40%, 60%': {
            transform: 'rotate(-5deg)',
          },
          '30%, 50%, 70%': {
            transform: 'rotate(5deg)',
          },
          '80%': {
            transform: 'rotate(-2deg)',
          },
          '90%': {
            transform: 'rotate(2deg)',
          },
        },
      },

      animation: {
        rotateFast: "rotateFast 1s linear 0s infinite normal forwards",
        heartbeat: "heartbeat 3s ease-in-out 0s infinite",
        slideInTop: "slideInTop 2s ease 0s 1 normal forwards",
        slideInTop1: "slideInTop 3s ease 0s 1 normal forwards",
        slideInTop2: "slideInTop 4s ease 0s 1 normal forwards",
        slideInTop3: "slideInTop 5s ease 0s 1 normal forwards",
        slideInTop4: "slideInTop 6s ease 0s 1 normal forwards",
        slideInBottom: "slideInBottom 2s ease 0s 1 normal forwards",
        slideInBottom1: "slideInBottom 3s ease 0s 1 normal forwards",
        slideInBottom2: "slideInBottom 4s ease 0s 1 normal forwards",
        slideInBottom3: "slideInBottom 5s ease 0s 1 normal forwards",
        slideInBottom4: "slideInBottom 6s ease 0s 1 normal forwards",
        slideInLeft: "slideInLeft 2s ease 0s 1 normal forwards",
        slideInRight: "slideInRight 2s ease 0s 1 normal forwards",
        fadeIn: "fadeIn 2s ease 0s 1 normal forwards",
        fadeInFast: "fadeIn 1s ease 0s 1 normal forwards",
        shakeRotate: "shakeRotate 50s ease 0s infinite normal forwards",
      }
    },
  },
}