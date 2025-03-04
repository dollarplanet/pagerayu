/* tailwind.config.js */
/** @type {import('tailwindcss').Config} */


const percentage = {
  "5%": "5%",
  "10%": "10%",
  "15%": "15%",
  "20%": "20%",
  "25%": "25%",
  "30%": "30%",
  "35%": "35%",
  "40%": "40%",
  "45%": "45%",
  "50%": "50%",
  "55%": "55%",
  "60%": "60%",
  "65%": "65%",
  "70%": "70%",
  "75%": "75%",
  "80%": "80%",
  "85%": "85%",
  "90%": "90%",
  "95%": "95%",
  "105%": "105%",
  "110%": "110%",
  "115%": "115%",
  "120%": "120%",
  "125%": "125%",
  "130%": "130%",
  "135%": "135%",
}

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      minHeight: {
        "view": ["100vh", "100dvh"],
        ...percentage,},
      height: {
        "view": ["100vh", "100dvh"],
        ...percentage,
      },
      scale: {
        flip: '-1',
      },
      width: percentage,
      borderRadius: percentage,
      padding: percentage,
      spacing: percentage,
      zIndex: {
        '1': '1',
      },
      fontFamily: {
        inknut: ['InknutAntiqua', 'sans-serif'],
        albert: ['AlbertSans', 'sans-serif'],
        irish: ['IrishGrover', 'sans-serif'],
        greatVibes: ['GreatVibes', 'sans-serif'],
        luckiestGuy: ['LuckiestGuy', 'sans-serif'],
        islandMoments: ['IslandMoments', 'sans-serif'],
        kalnia: ['Kalnia', 'sans-serif'],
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

        rotate: {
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

        shakeRotateRight: {
          '0%': {
            transform: 'rotate(0deg)',
            transformOrigin: 'bottom right',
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

        upDown: {
          '0%, 100%': {
            transform: 'translateY(0)',
          },
          '50%': {
            transform: 'translateY(12px)',
          },
        },
        leftRight: {
          '0%, 100%': {
            transform: 'translateX(0)',
          },
          '50%': {
            transform: 'translateX(12px)',
          },
        },
      },

      animation: {
        rotateFast: "rotate 1s linear 0s infinite normal forwards",
        rotate1: "rotate 5s linear 0s infinite normal forwards",
        rotate2: "rotate 8s linear 0s infinite normal forwards",
        rotate3: "rotate 10s linear 0s infinite normal forwards",
        rotate4: "rotate 15s linear 0s infinite normal forwards",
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
        slideInLeft2: "slideInLeft 3s ease 0s 1 normal forwards",
        slideInRight: "slideInRight 2s ease 0s 1 normal forwards",
        fadeIn: "fadeIn 2s ease 0s 1 normal forwards",
        fadeInFast: "fadeIn 1s ease 0s 1 normal forwards",
        shakeRotate: "shakeRotate 50s ease 0s infinite normal forwards",
        shakeRotateRight: "shakeRotateRight 50s ease 0s infinite normal forwards",
        shakeRotateRight2: "shakeRotateRight 75s ease 0s infinite normal forwards",
        upDown1: "upDown 5s ease 0s infinite normal forwards",
        upDown2: "upDown 8s ease 0s infinite normal forwards",
        upDown3: "upDown 13s ease 0s infinite normal forwards",
        upDown4: "upDown 17s ease 0s infinite normal forwards",
        upDown5: "upDown 21s ease 0s infinite normal forwards",
        leftRight1: "leftRight 5s ease 0s infinite normal forwards",
        leftRight2: "leftRight 8s ease 0s infinite normal forwards",
        leftRight3: "leftRight 13s ease 0s infinite normal forwards",
        leftRight4: "leftRight 17s ease 0s infinite normal forwards",
        leftRight5: "leftRight 21s ease 0s infinite normal forwards",
      }
    },
  },
}