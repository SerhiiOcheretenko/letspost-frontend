'use client';
import * as style from '@/components/ui/Listbox/Listbox.css';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import CheckmarkIcon from '@/assets/icons/checkmark-icon.svg';
import DropdownIcon from '@/assets/icons/dropdown-icon.svg';

export type ListboxItem = { label: string; value: string };
type ListboxProps = {
  label?: string;
  description?: string;
  items: ListboxItem[];
  selectedItem: ListboxItem | null;
  onSelectedItemChange: (item: ListboxItem) => void;
};

export default function Listbox({
  label,
  description,
  items,
  selectedItem,
  onSelectedItemChange,
}: ListboxProps) {
  const [isListOpen, setIsListOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPortalContainer(document.body);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        inputRef.current?.contains(target) ||
        containerRef.current?.contains(target)
      ) {
        return;
      }
      setIsListOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const updatePosition = () => {
    if (inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width,
      });
    }
  };

  useEffect(() => {
    if (isListOpen) {
      updatePosition();
      window.addEventListener('resize', updatePosition);
      window.addEventListener('scroll', updatePosition, true);
      return () => {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
      };
    }
  }, [isListOpen]);

  const DropdownList = (
    <div
      data-interactive="true"
      className={style.listContainer}
      ref={containerRef}
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        width: `${position.width}px`,
      }}
    >
      {items.map((item, index) => (
        <div
          className={style.listRow}
          key={index}
          onClick={() => {
            onSelectedItemChange(item);
            setIsListOpen(false);
          }}
          style={{
            paddingLeft: selectedItem ? '2.25rem' : '1rem',
          }}
        >
          {selectedItem && selectedItem.value === item.value && (
            <div className={style.listRowIconContainer}>
              <CheckmarkIcon />
            </div>
          )}
          <p className={style.listRowText}>{item.label}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div className={style.viewContainer} data-interactive="true">
      {label && <p className={style.label}>{label}</p>}
      {description && <p className={style.description}>{description}</p>}
      <div
        ref={inputRef}
        className={style.listboxInput}
        onClick={() => setIsListOpen(!isListOpen)}
      >
        <span
          className={style.listboxInputText}
          style={{ color: !selectedItem ? '#A1A1AA' : undefined }}
        >
          {selectedItem ? selectedItem.label : 'Select'}
        </span>

        <div className={style.dropdownIconContainer}>
          <DropdownIcon className={style.dropdownIcon} />
        </div>
      </div>

      {isListOpen &&
        portalContainer &&
        createPortal(DropdownList, portalContainer)}
    </div>
  );
}
