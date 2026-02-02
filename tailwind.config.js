tailwind.config = {
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0a0a0f',
        'bg-darker': '#050508',
        'accent-purple': '#a855f7',
        'accent-blue': '#3b82f6',
        'accent-pink': '#ec4899',
        'accent-cyan': '#06b6d4',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'display': ['Outfit', 'sans-serif'],
      },
      animation: {
        'gradient': 'gradient 3s ease infinite',
        'fadeInUp': 'fadeInUp 0.8s ease',
        'fadeInRight': 'fadeInRight 0.8s ease',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInRight: {
          'from': { opacity: '0', transform: 'translateX(-30px)' },
          'to': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
  daisyui: {
    themes: ["dark"],
  },
}
