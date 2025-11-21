import { style } from '@vanilla-extract/css';

export const containerPrimary = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '0.5rem',
  border: '1px solid #3F3F46',
  background: '#18181B',
  cursor: 'pointer',
  width: 'fit-content',
  height: 'fit-content',

  boxShadow: '0 2px 0 0 rgba(255, 255, 255, 0.15) inset',

  selectors: {
    '&:hover': {
      background:
        'linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 100%), #18181B',
    },
  },
});

export const iconPrimary = style({
  fill: '#A1A1AA',
});

export const containerSecondary = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '0.5rem',
  border: '1px solid #E4E4E7',
  background: '#fff',
  cursor: 'pointer',
  width: 'fit-content',
  height: 'fit-content',

  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',

  selectors: {
    '&:hover': {
      background:
        'linear-gradient(0deg, rgba(0, 0, 0, 0.03) 0%, rgba(0, 0, 0, 0.03) 100%), #FFF',
    },
  },
});

export const iconSecondary = style({
  fill: '#09090B',
});
