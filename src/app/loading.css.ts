import { style, keyframes } from '@vanilla-extract/css';

const spin = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(360deg)' },
});

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  width: '100vw',
  gap: '1rem',
  color: '#52525b',
});

export const spinner = style({
  width: '40px',
  height: '40px',
  border: '4px solid #e4e4e7',
  borderTop: '4px solid #18181b',
  borderRadius: '50%',
  animation: `${spin} 1s linear infinite`,
});

export const text = style({
  fontSize: '1rem',
  fontWeight: 500,
});
