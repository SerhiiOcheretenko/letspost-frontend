import { style } from '@vanilla-extract/css';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100vh',
  width: '100vw',
  textAlign: 'center',
  gap: '1rem',
  color: '#27272a',
});

export const heading = style({
  fontSize: '1.75rem',
  fontWeight: 700,
});

export const description = style({
  fontSize: '1rem',
  color: '#52525b',
  maxWidth: '400px',
});

export const link = style({
  marginTop: '1rem',
  background: '#18181b',
  color: '#fff',
  fontSize: '0.875rem',
  fontWeight: 600,
  lineHeight: '1.25rem',
  padding: '0.5rem 0.75rem',
  borderRadius: '0.375rem',
  textDecoration: 'none',
  border: '1px solid #3F3F46',
  boxShadow: '0 2px 0 0 rgba(255, 255, 255, 0.15) inset',
  transition: 'all 0.2s ease',

  selectors: {
    '&:hover': {
      background:
        'linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 100%), #18181B',
    },
  },
});
