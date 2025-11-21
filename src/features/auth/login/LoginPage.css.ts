import { style } from '@vanilla-extract/css';

export const page = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  width: '100vw',
  background: '#F8FAFC',
});

export const loginBox = style({
  display: 'flex',
  width: '100%',
  maxWidth: '24rem',
  padding: '1.5rem 1.5rem',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '1.5rem',

  borderRadius: '0.25rem',
  border: '1px solid #E2E8F0',
  background: '#FFF',
});

export const title = style({
  color: '#020618',

  fontSize: '1.25rem',
  fontStyle: 'normal',
  fontWeight: 700,
  lineHeight: '1.75rem',
  letterSpacing: 0,
});

export const subtitle = style({
  color: '#62748E',

  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 400,
  lineHeight: '1.25rem',
  letterSpacing: 0,
});

export const headerContainer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '0.25rem',
});

export const button = style({
  display: 'flex',
  height: '2.5rem',
  padding: '0.625rem 0rem',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'stretch',

  borderRadius: '0.5rem',
  border: '1px solid #3F3F46',
  background: '#18181B',

  color: '#FFF',
  fontSize: '1rem',
  fontWeight: 600,
  lineHeight: '1.5rem',

  boxShadow: '0 2px 0 0 rgba(255, 255, 255, 0.15) inset',
  cursor: 'pointer',
  transition: 'all 0.2s ease',

  selectors: {
    '&::-moz-focus-inner': {
      border: 0,
      padding: 0,
    },
    '&:focus': {
      outline: 'none',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: 'none',
      boxShadow: 'none',
    },
    '&:disabled': {
      border: '1px solid #9C9CA0 !important',
      background: '#89898A',
      boxShadow: '0 2px 0 0 rgba(255, 255, 255, 0.15) inset',
      cursor: 'not-allowed',
    },
  },
});
