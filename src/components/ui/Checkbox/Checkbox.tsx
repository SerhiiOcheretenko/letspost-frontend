import * as style from '@/components/ui/Checkbox/Checkbox.css';
import CheckmarkIcon from '@/assets/icons/checkmark-icon.svg';

type CheckboxProps = {
  checked: boolean;
  onChange?: () => void;
};

export default function Checkbox({ checked, onChange }: CheckboxProps) {
  return (
    <div
      data-interactive="true"
      onChange={onChange}
      className={checked ? style.checkboxChecked : style.checkboxUnchecked}
    >
      {checked && <CheckmarkIcon className={style.checkmark} />}
    </div>
  );
}
