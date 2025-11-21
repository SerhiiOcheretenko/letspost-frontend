import { style } from '@vanilla-extract/css';

export const userMenuContainer = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
});

export const userButton = style({
  display: 'flex',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
});

export const avatar = style({
  borderRadius: '0.375rem',
});
