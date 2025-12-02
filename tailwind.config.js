/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './src/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    safelist: [
        {
            pattern: /from-(purple|pink|blue|cyan|green|red)-(400|500|600)/,
        },
        {
            pattern: /to-(purple|pink|blue|cyan|green|red)-(400|500|600)/,
        }
    ],
    theme: {
        extend: {
            colors: {
                "primary": {
                    50: "#F0F0FE",
                    100: "#E1E2FE",
                    200: "#C4C5FD",
                    300: "#A6A8FC",
                    400: "#898BFB",
                    500: "#6B6EFA",
                    600: "#5255F9",
                    700: "#3538F8",
                    800: "#161AF7", // primary
                    900: "#040780",
                    950: "#020340"
                },
                "secondary": {
                    50: "#EFF0FF",
                    100: "#E2E3FF",
                    200: "#C5C8FF",
                    300: "#A7ADFF",
                    400: "#8891FF",
                    500: "#6775FF", // secondary
                    600: "#3551FF",
                    700: "#0034DA",
                    800: "#00229B",
                    900: "#001160",
                    950: "#000840"
                },
                "accent": {
                    50: "#FFF0F1",
                    100: "#FFE1E2",
                    200: "#FFBFC1",
                    300: "#FF9EA1",
                    400: "#FF7A7F",
                    500: "#FF4652", // accent
                    600: "#E00025",
                    700: "#A90019",
                    800: "#75000E",
                    900: "#480005",
                    950: "#310003"
                },
                "success": {
                    50: "#F6FFF2",
                    100: "#E4FCD9",
                    200: "#C4F4AF",
                    300: "#A6E58A",
                    400: "#8BD06D",
                    500: "#70B054",
                    600: "#608052",
                    700: "#4E534B",
                    800: "#363636",
                    900: "#1A1A1A",
                    950: "#0D0D0D"
                },
                "cobalt": {
                    50: "#F1F4F8",
                    100: "#E0E6F0",
                    200: "#C0CDE2",
                    300: "#A4B7D6",
                    400: "#83A0C9",
                    500: "#6D88AE",
                    600: "#5A7191",
                    700: "#485B75",
                    800: "#36455B",
                    900: "#273344",
                    950: "#1F2937"
                },
                "obsidian": {
                    50: "#F3F4F5",
                    100: "#E7E8EB",
                    200: "#CCCFD5",
                    300: "#B4B9C2",
                    400: "#9CA3AF",
                    500: "#808792",
                    600: "#656B74",
                    700: "#4A4E55",
                    800: "#32353A",
                    900: "#1C1E21",
                    950: "#121316"
                },
                brand: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                }
            },
            fontFamily: {
                'sans': ['Inter', 'sans-serif'],
            },
            keyframes: {
                float: {
                    '0%': {
                        transform: 'translateY(100vh) rotate(0deg)',
                        opacity: '0'
                    },
                    '10%': {
                        opacity: '0.6'
                    },
                    '90%': {
                        opacity: '0.6'
                    },
                    '100%': {
                        transform: 'translateY(-100px) rotate(360deg)',
                        opacity: '0'
                    }
                },
                'fade-in': {
                    '0%': {
                        opacity: '0',
                        transform: 'translateY(1rem)'
                    },
                    '100%': {
                        opacity: '1',
                        transform: 'translateY(0)'
                    }
                }
            },
            animation: {
                float: 'float linear infinite',
                'fade-in': 'fade-in 1s ease-out forwards',
                'fade-in-delayed': 'fade-in 1s ease-out 0.3s forwards'
            }
        },
    },
    plugins: [
        function ({ addUtilities, theme }) {
            const newUtilities = {
                ".text-stroke": {
                    "-webkit-text-stroke-width": "1px",
                },
                ".text-stroke-2": {
                    "-webkit-text-stroke-width": "2px",
                },
                ".text-stroke-4": {
                    "-webkit-text-stroke-width": "4px",
                },
                // stroke colors (linked to Tailwind's color palette)
                ".text-stroke-black": {
                    "-webkit-text-stroke-color": theme("colors.black"),
                },
                ".text-stroke-white": {
                    "-webkit-text-stroke-color": theme("colors.white"),
                },
                ".text-stroke-accent": {
                    "-webkit-text-stroke-color": theme("colors.accent.500"),
                },
                ".text-stroke-primary": {
                    "-webkit-text-stroke-color": theme("colors.primary.800"),
                },
            };

            addUtilities(newUtilities, ["responsive"]);
        },
    ],
}