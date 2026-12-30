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
        sub: color('sub'), raised: color('raised'), focus: color('focus'), warnbg: color('warnbg'), scrim: color('scrim'), onfill: color('onfill'), oktext: color('oktext'), warntext: color('warntext'), bluetext: color('bluetext'),
      },
      fontFamily: { bn: ['NotoSansBengali_400Regular', 'Noto Sans Bengali', 'system-ui', 'sans-serif'] },
      maxWidth: { page: '980px', read: '1120px', grid: '1280px', doc: '900px' },
    },
  },
};
