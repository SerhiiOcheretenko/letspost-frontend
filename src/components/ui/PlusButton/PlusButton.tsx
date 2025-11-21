import * as style from './PlusButton.css';
import PlusIcon from '@/assets/icons/plus-icon.svg';

type PlusButtonProps = {
  size: 'xs' | 's' | 'm' | 'l' | 'xl';
  type: 'primary' | 'secondary';
  style?: React.CSSProperties;
  onClick?: () => void;
};

export default function PlusButton({
  size,
  type,
  style: styleProps,
  onClick,
}: PlusButtonProps) {
  const paddingBySize: Record<
    PlusButtonProps['size'],
    React.CSSProperties['padding']
  > = {
    xs: '0.25rem',
    s: '0.375rem',
    m: '0.5rem',
    l: '0.625rem',
    xl: '0.75rem',
  };

  return (
    <div
      className={
        type === 'primary' ? style.containerPrimary : style.containerSecondary
      }
      style={{
        padding: paddingBySize[size],
        ...styleProps,
      }}
      onClick={onClick}
    >
      <PlusIcon
        className={type === 'primary' ? style.iconPrimary : style.iconSecondary}
      />
    </div>
  );
}
