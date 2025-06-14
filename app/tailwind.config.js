/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        'xs': '0.6875rem',    // 11px (was 12px)
        'sm': '0.8125rem',    // 13px (was 14px)
        'base': '0.875rem',   // 14px (was 16px)
        'lg': '1rem',         // 16px (was 18px)
        'xl': '1.125rem',     // 18px (was 20px)
        '2xl': '1.375rem',    // 22px (was 24px)
        '3xl': '1.75rem',     // 28px (was 30px)
        '4xl': '2rem',        // 32px (was 36px)
      },
      spacing: {
        '0.5': '0.1rem',      // 1.6px (was 2px)
        '1': '0.2rem',        // 3.2px (was 4px)
        '1.5': '0.3rem',      // 4.8px (was 6px)
        '2': '0.4rem',        // 6.4px (was 8px)
        '2.5': '0.5rem',      // 8px (was 10px)
        '3': '0.6rem',        // 9.6px (was 12px)
        '3.5': '0.7rem',      // 11.2px (was 14px)
        '4': '0.8rem',        // 12.8px (was 16px)
        '5': '1rem',          // 16px (was 20px)
        '6': '1.2rem',        // 19.2px (was 24px)
        '7': '1.4rem',        // 22.4px (was 28px)
        '8': '1.6rem',        // 25.6px (was 32px)
        '10': '2rem',         // 32px (was 40px)
        '12': '2.4rem',       // 38.4px (was 48px)
        '16': '3.2rem',       // 51.2px (was 64px)
        '20': '4rem',         // 64px (was 80px)
        '24': '4.8rem',       // 76.8px (was 96px)
        '32': '6.4rem',       // 102.4px (was 128px)
        '40': '8rem',         // 128px (was 160px)
        '48': '9.6rem',       // 153.6px (was 192px)
        '56': '11.2rem',      // 179.2px (was 224px)
        '64': '12.8rem',      // 204.8px (was 256px)
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    function({ addUtilities }) {
      const newUtilities = {
        '.scrollbar-thin': {
          'scrollbar-width': 'thin',
        },
        '.scrollbar-thin::-webkit-scrollbar': {
          width: '6px',
        },
        '.scrollbar-track-transparent::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '.scrollbar-thumb-slate-300::-webkit-scrollbar-thumb': {
          'background-color': 'rgb(203 213 225)',
          'border-radius': '3px',
        },
        '.scrollbar-thumb-slate-300::-webkit-scrollbar-thumb:hover': {
          'background-color': 'rgb(148 163 184)',
        },
        '.dark .scrollbar-thumb-slate-600::-webkit-scrollbar-thumb': {
          'background-color': 'rgb(71 85 105)',
          'border-radius': '3px',
        },
        '.dark .scrollbar-thumb-slate-600::-webkit-scrollbar-thumb:hover': {
          'background-color': 'rgb(100 116 139)',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}
