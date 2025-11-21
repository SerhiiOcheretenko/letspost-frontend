import { style } from '@vanilla-extract/css';

export const dropdownMenu = style({
  top: 'calc(100% + 0.5rem)',
  right: 0,
  zIndex: 100,

  display: 'flex',
  width: '14rem',
  padding: '0.25rem',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 0,

  position: 'absolute',

  borderRadius: '0.75rem',
  border: '1px solid #E4E4E7',
  background: '#FAFAFA',

  boxShadow:
    '0 4px 6px -4px rgba(0, 0, 0, 0.10), 0 10px 15px -3px rgba(0, 0, 0, 0.10)',
});

export const dropdownItem = style({
  selectors: {
    '&:hover': {
      background: '#f4f4f5',
    },
  },

  display: 'flex',
  padding: '0.5rem 1rem',
  alignItems: 'center',
  gap: '0.75rem',
  alignSelf: 'stretch',

  borderRadius: '0.5rem',
  cursor: 'pointer',
});

export const dropdownItemText = style({
  color: '#09090B',

  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: '1.25rem',
});

export const dropdownItemIconContainer = style({
  width: '1rem',
  height: '1rem',
  opacity: 0.5,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const separatorRow = style({
  display: 'flex',
  padding: '0.25rem 1rem',
  flexDirection: 'column',
  alignItems: 'flex-start',
  alignSelf: 'stretch',
});

export const separator = style({
  height: '0.0625rem',
  alignSelf: 'stretch',
  background: '#E4E4E7',
});
