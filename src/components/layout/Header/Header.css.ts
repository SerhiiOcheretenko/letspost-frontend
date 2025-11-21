import { style } from '@vanilla-extract/css';

export const header = style({
  display: 'flex',
  padding: '0rem 1rem',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '3.5rem',
  gap: '1rem',
});

export const headerLeftContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: '3rem',
  height: '100%',
});

export const navigationItemsRow = style({
  display: 'flex',
  alignItems: 'flex-start',
  gap: '0.75rem',
  height: '100%',
});

export const navigationItemContainer = style({
  display: 'flex',
  height: '100%',
  position: 'relative',
});

export const activeItemLine = style({
  width: '100%',
  height: '0.125rem',
  position: 'absolute',
  bottom: '0rem',
  borderRadius: '624.9375rem',
  background: '#09090B',
});

export const navigationItem = style({
  display: 'flex',
  padding: '0.5rem',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'pointer',
});

export const navigationItemText = style({
  color: '#09090B',

  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 600,
  lineHeight: '1.25rem',
  whiteSpace: 'nowrap',
});

export const logo = style({ display: 'block' });
