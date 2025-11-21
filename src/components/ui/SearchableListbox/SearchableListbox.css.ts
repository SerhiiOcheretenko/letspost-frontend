import { style } from '@vanilla-extract/css';

export const viewContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  width: '100%',
  maxWidth: '18rem',
  position: 'relative',
});

export const label = style({
  color: '#09090B',
  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 600,
  lineHeight: '1.25rem',
});

export const description = style({
  color: '#A1A1AA',
  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: '1.25rem',
});

export const listboxInput = style({
  display: 'flex',
  height: '2.25rem',
  padding: '0.5rem 0.75rem',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: '0.75rem',
  alignSelf: 'stretch',

  borderRadius: '0.5rem',
  border: '1px solid #E4E4E7',
  background: '#FFF',

  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  cursor: 'pointer',
  WebkitTapHighlightColor: 'transparent',

  selectors: {
    '&:hover': {
      background: '#f9f9f9',
    },
  },
});

export const listboxInputText = style({
  color: '#09090B',
  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: '1.25rem',

  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  width: '100%',
});

export const listContainer = style({
  display: 'flex',
  height: 'fit-content',
  maxHeight: 'calc(9.5rem + 4.0625rem)',
  padding: '0rem 0.25rem 0.25rem 0.25rem',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: 0,
  zIndex: 10000,
  overflowY: 'auto',

  position: 'fixed',

  borderRadius: '0.75rem',
  border: '1px solid #E4E4E7',
  background: '#FFF',

  boxShadow:
    '0 4px 6px -4px rgba(0, 0, 0, 0.10), 0 10px 15px -3px rgba(0, 0, 0, 0.10)',
});

export const listRow = style({
  display: 'flex',
  padding: '0.5rem 0.5rem 0.5rem 2.25rem',
  alignItems: 'center',
  gap: '0.5rem',
  alignSelf: 'stretch',

  borderRadius: '0.5rem',
  background: '#FFF',

  cursor: 'pointer',
  position: 'relative',

  selectors: {
    '&:hover': {
      background: '#f4f4f5',
    },
  },
  WebkitTapHighlightColor: 'transparent',
});

export const listRowIconContainer = style({
  width: '1rem',
  height: '1rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  left: '0.625rem',
});

export const listRowText = style({
  color: '#09090B',
  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: '1.25rem',
});

export const searchContainer = style({
  display: 'flex',
  width: '100%',
  padding: '0.5rem',
  borderBottom: '1px solid #E4E4E7',
  background: '#FFF',
  position: 'sticky',
  top: 0,
  zIndex: 2,
  marginBottom: '0.25rem',
});

export const noResultsText = style({
  padding: '0.75rem 1rem',
  fontSize: '0.875rem',
  color: '#A1A1AA',
  fontStyle: 'italic',
});

export const dropdownIconContainer = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const dropdownIcon = style({
  fill: '#71717A',
});
