export const BRAND = {
  blue: '#2563EB',
  indigo: '#4F46E5',
  purple: '#9333EA',
  fuchsia: '#C026D3',
  danger: '#E11D48',
  warn: '#D97706',
  success: '#16A34A',
};

export const makeTheme = (mode = 'light') => {
  const dark = mode === 'dark';
  return {
    dark,
    bg: dark ? '#070A13' : '#F8FAFC',
    card: dark ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.86)',
    border: dark ? 'rgba(148,163,184,0.18)' : 'rgba(148,163,184,0.25)',
    text: dark ? '#E5E7EB' : '#0B1220',
    muted: dark ? 'rgba(226,232,240,0.72)' : 'rgba(15,23,42,0.6)',
    link: dark ? '#60A5FA' : BRAND.blue,
    grad: [BRAND.blue, BRAND.indigo, BRAND.purple],
  };
};
