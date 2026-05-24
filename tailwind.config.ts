import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        // 神秘紫黑配色 - 商业塔罗主题
        mystic: {
          50: "#f6f4ff",
          100: "#ece8ff",
          200: "#dad2ff",
          300: "#bcaeff",
          400: "#9a82ff",
          500: "#7b5cff",
          600: "#6839f5",
          700: "#5928d8",
          800: "#4922af",
          900: "#3d1f8e",
          950: "#251059"
        },
        gold: {
          50: "#fefbe8",
          100: "#fef5c3",
          200: "#fde88a",
          300: "#fbd247",
          400: "#f9bc1f",
          500: "#e89a08",
          600: "#c87404",
          700: "#a05108",
          800: "#83400e",
          900: "#6f3512",
          950: "#411a05"
        },
        ink: {
          50: "#f6f7fb",
          100: "#ebedf5",
          200: "#d2d6e8",
          300: "#abb2d1",
          400: "#7d87b3",
          500: "#5d6798",
          600: "#494f7e",
          700: "#3c4267",
          800: "#343856",
          900: "#1d1f33",
          950: "#0c0d1a"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"]
      },
      backgroundImage: {
        "mystic-gradient":
          "linear-gradient(135deg, #251059 0%, #4922af 50%, #1d1f33 100%)",
        "card-back":
          "radial-gradient(circle at 50% 50%, #6839f5 0%, #3d1f8e 40%, #1d1f33 100%)"
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        float: "float 4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
