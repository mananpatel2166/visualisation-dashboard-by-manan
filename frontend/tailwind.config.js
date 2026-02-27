/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#7367F0',
                secondary: '#A8AAAE',
                success: '#28C76F',
                danger: '#EA5455',
                warning: '#FF9F43',
                info: '#00CFE8',
                dark: '#4B4B4B',
                light: '#F8F8F8',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
