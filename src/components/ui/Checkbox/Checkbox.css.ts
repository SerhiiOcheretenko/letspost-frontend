import { style } from '@vanilla-extract/css';

export const checkboxChecked = style({
  display: 'flex',
  width: '1rem',
  height: '1rem',
  justifyContent: 'center',
  alignItems: 'center',
  flexShrink: 0,
  cursor: 'pointer',

  borderRadius: '0.25rem',
  border: '1px solid #27272A',
  background: '#18181B',

  boxShadow: '0 2px 0 0 rgba(255, 255, 255, 0.15) inset',

  selectors: {
    '&:hover': {
      border: '1px solid #3F3F46',
      background:
        'linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.05) 100%), #18181B',
    },
  },
});

export const checkboxUnchecked = style({
  width: '1rem',
  height: '1rem',
  flexShrink: 0,
  cursor: 'pointer',

  borderRadius: '0.25rem',
  border: '1px solid #E4E4E7',
  background: '#FFF',

  selectors: {
    '&:hover': {
      border: '1px solid #B6B6B9',
    },
  },
});

export const checkmark = style({
  fill: 'white',
});
