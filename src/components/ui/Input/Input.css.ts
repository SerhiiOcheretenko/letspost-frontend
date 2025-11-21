import { style } from '@vanilla-extract/css';

export const wrapper = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
  width: '100%',
});

export const label = style({
  fontSize: '0.875rem',
  fontWeight: 600,
  lineHeight: '1.25rem',
  color: '#09090B',
});

export const inputWrapper = style({
  display: 'flex',
  alignItems: 'center',
  border: '1px solid #E4E4E7',
  borderRadius: '0.5rem',
  boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  padding: '0.375rem 0.75rem',
  background: '#fff',
  height: '2.25rem',
  transition: 'border 0.2s ease',
  selectors: {
    '&:hover': {
      borderColor: '#B6B6B9',
    },
    '&:focus-within': {
      border: '1px solid #3B82F6',
      // boxShadow: '0 0 0 2px rgba(25, 118, 210, 0.2)',
      boxShadow: 'none',
      outline: 'none',
    },
    '&:focus': {
      outline: 'none',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: 'none',
      boxShadow: 'none',
    },
    [`${wrapper}[data-error="true"] &`]: {
      border: '1px solid #EF4444',
    },
    [`${wrapper}[data-disabled="true"] &`]: {
      background: '#FAFAFA',
      borderColor: '#E4E4E7',
      // cursor: 'not-allowed',
    },
  },
});

export const input = style({
  flex: 1,
  maxWidth: '100%',
  border: 'none',
  outline: 'none',
  fontSize: '1rem',
  lineHeight: '1.5rem',
  background: 'transparent',
  color: '#09090B',
  selectors: {
    '&::placeholder': {
      color: '#A1A1AA',
    },
    [`${wrapper}[data-disabled="true"] &`]: {
      color: '#A1A1AA',
    },
    '&:focus': {
      outline: 'none',
      boxShadow: 'none',
    },
    '&:focus-visible': {
      outline: 'none',
      boxShadow: 'none',
    },
  },
});

export const helperText = style({
  fontSize: '0.875rem',
  fontStyle: 'normal',
  fontWeight: 500,
  lineHeight: '1.25rem',
  color: '#A1A1AA',
  selectors: {
    [`${wrapper}[data-error="true"] &`]: {
      color: '#B91C1C',
    },
    [`${wrapper}[data-disabled="true"] &`]: {
      color: '#A1A1AA',
    },
  },
});

export const icon = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '0.875rem',
  height: '0.625rem',
  color: '#A1A1AA',
  marginRight: '0.5rem',
  selectors: {
    [`${wrapper}[data-disabled="true"] &`]: {
      color: '#A1A1AA',
    },
  },
});

export const trailingIcon = style([
  icon,
  { marginRight: 0, marginLeft: '8px' },
]);

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: '1rem',
  alignSelf: 'stretch',
});
