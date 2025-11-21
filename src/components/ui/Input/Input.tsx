import * as styles from './Input.css';

type InputProps = {
  ref?: React.RefObject<HTMLInputElement | null>;
  iconLeading?: boolean;
  iconTrailing?: boolean;
  label?: string;
  placeholder?: string;
  helperText?: string;
  error?: boolean;
  disabled?: boolean;
  value: string;
  onChange: (value: string) => void;
  type: 'text' | 'password' | 'email';
};

export default function Input({
  ref,
  iconLeading,
  iconTrailing,
  label,
  placeholder,
  helperText,
  error = false,
  disabled = false,
  value,
  onChange,
  type,
}: InputProps) {
  return (
    <div
      data-interactive="true"
      className={styles.wrapper}
      data-error={error}
      data-disabled={disabled}
    >
      {label && <label className={styles.label}>{label}</label>}

      <div className={styles.inputWrapper}>
        {iconLeading && <span className={styles.icon}>{iconLeading}</span>}
        <input
          ref={ref}
          className={styles.input}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        {iconTrailing && (
          <span className={styles.trailingIcon}>{iconTrailing}</span>
        )}
      </div>

      {helperText && <p className={styles.helperText}>{helperText}</p>}
    </div>
  );
}
