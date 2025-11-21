import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import * as style from './Dropdown.css';
import { createPortal } from 'react-dom';

export type DropdownItem =
  | {
      type: 'separator';
    }
  | {
      type: 'link';
      label: string;
      link: string;
      Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
    }
  | {
      type: 'button';
      label: string;
      onClick: () => void;
      Icon?: React.FC<React.SVGProps<SVGSVGElement>>;
    };

type DropdownProps = {
  items: DropdownItem[];
  isOpen: boolean;
  onClose: (e?: React.MouseEvent<HTMLDivElement, React.MouseEvent>) => void;
  anchorRef?: React.RefObject<HTMLElement | null>;
};

export default function Dropdown({
  items,
  isOpen,
  onClose,
  anchorRef,
}: DropdownProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );
  const [position, setPosition] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  useEffect(() => {
    setPortalContainer(document.body);
  }, []);

  // Вираховуємо позицію при відкритті
  useEffect(() => {
    if (isOpen && anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();

      console.log('rect', rect);

      setPosition({
        top: rect.bottom + window.scrollY + 4, // нижче кнопки
        left: rect.left + window.scrollX + rect.width, // вирівняно по лівому краю
      });
    }
  }, [isOpen, anchorRef]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    }

    document.addEventListener('mouseup', handleClickOutside);
    return () => document.removeEventListener('mouseup', handleClickOutside);
  }, [onClose]);

  if (!portalContainer) return null;

  const DropdownComponent = (
    <div
      data-interactive={'true'}
      ref={ref}
      className={style.dropdownMenu}
      style={{
        display: isOpen ? 'block' : 'none',
        ...(anchorRef
          ? {
              position: 'absolute',
              top: position.top,
              left: position.left,
              zIndex: 1000,
              transform: 'translateX(-100%)',
            }
          : {}),
      }}
    >
      {items.map((item, index) => {
        if (item.type === 'separator') {
          return (
            <div
              data-interactive={'true'}
              key={index}
              className={style.separatorRow}
            >
              <div className={style.separator}></div>
            </div>
          );
        }

        if (item.type === 'link') {
          return (
            <Link
              data-interactive={'true'}
              href={item.link}
              key={index}
              className={style.dropdownItem}
            >
              {item.Icon && (
                <div className={style.dropdownItemIconContainer}>
                  <item.Icon width={12} height={12} />
                </div>
              )}
              <span className={style.dropdownItemText}>{item.label}</span>
            </Link>
          );
        }

        if (item.type === 'button') {
          return (
            <div
              data-interactive={'true'}
              key={index}
              className={style.dropdownItem}
              onClick={item.onClick}
            >
              {item.Icon && (
                <div className={style.dropdownItemIconContainer}>
                  <item.Icon width={13} height={12} />
                </div>
              )}
              <span className={style.dropdownItemText}>{item.label}</span>
            </div>
          );
        }

        return null;
      })}
    </div>
  );

  return anchorRef
    ? createPortal(DropdownComponent, portalContainer)
    : DropdownComponent;
}
