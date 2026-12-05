/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Unbounded', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
      },
      colors: {
        kg: {
          ink: '#03060f',
          navy: '#0a1a3c',
          blue: '#2f66a6',
          sky: '#a8cbe8',
          ice: '#7fb4ff',
          copper: '#e08f5f',
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("daisyui")],
  daisyui: {
    themes: [
      {
        kg_dark: {
          "primary": "#7fb4ff",
          "primary-content": "#03060f",
          "secondary": "#e08f5f",
          "secondary-content": "#1a0c04",
          "accent": "#a8cbe8",
          "accent-content": "#03060f",
          "neutral": "#0a1328",
          "neutral-content": "#e8eefa",
          "base-100": "#040814",
          "base-200": "#0a1328",
          "base-300": "#18264a",
          "base-content": "#e8eefa",
          "info": "#7fb4ff",
          "success": "#3ddc97",
          "warning": "#fbbf24",
          "error": "#f87171",
        },
      },
    ],
    darkTheme: "kg_dark",
    logs: false,
  },
};