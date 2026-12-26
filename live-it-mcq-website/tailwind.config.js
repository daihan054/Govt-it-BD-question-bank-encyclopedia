const color = name => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        bg: color('bg'), card: color('card'), ink: color('ink'), mut: color('mut'), line: color('line'),
        blue: color('blue'), soft: color('soft'), ok: color('ok'), okbg: color('okbg'),
        no: color('no'), nobg: color('nobg'), warn: color('warn'),
      },
      fontFamily: { bn: ['NotoSansBengali_400Regular', 'Noto Sans Bengali', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '980px' },
    },
  },
};
