import { style } from '@vanilla-extract/css';

export const contentContainerWrapper = style({
  backgroundColor: 'transparent',
  height: 'fit-content',
  width: '100%',
  padding: '0rem 0.5rem',
});

export const contentContainer = style({
  background: '#fff',

  marginBottom: '0.5rem',
  height: 'fit-content',
  minHeight: 'calc(100vh - 4rem)',
  borderRadius: '0.5rem',
  border: '1px solid #F4F4F5',

  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  padding: '2.5rem',
});
