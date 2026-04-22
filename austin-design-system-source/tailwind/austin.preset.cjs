/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        austin: {
          'logo-blue': '#44499C',
      'logo-green': '#009F4D',
      'faded-white': '#F7F6F5',
      'compliant-green': '#008743',
      'dark-blue': '#22254E',
      'dark-green': '#005027',
      'light-blue': '#DCF2FD',
      'light-green': '#DFF0E3',
      'red': '#F83125',
      'orange': '#FF8F00',
      'yellow': '#FFC600',
      'cyan': '#009CDE',
      'purple': '#9F3CC9',
      'light-gray': '#C6C5C4',
      'brown': '#8F5201',
      'dark-gray': '#636262',
      'black': '#000000',
          white: '#FFFFFF',
        },
        coa: {
          brand: {
            primary: '#44499C',
            secondary: '#009F4D',
            secondaryAccessible: '#008743',
          },
          surface: {
            page: '#F7F6F5',
            default: '#FFFFFF',
            info: '#DCF2FD',
            success: '#DFF0E3',
          },
          text: {
            primary: '#22254E',
            secondary: '#636262',
            inverse: '#FFFFFF',
          },
          status: {
            error: '#F83125',
            warning: '#FFC600',
            info: '#009CDE',
            success: '#008743',
          },
        },
      },
      fontFamily: {
        coa: ['var(--coa-font-sans)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        coa: '0.75rem',
      },
    },
  },
};
