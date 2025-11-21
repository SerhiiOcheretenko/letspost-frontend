'use client';

import * as style from '@/components/ui/SearchableMultiSelectListbox/SearchableMultiSelectListbox.css';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Checkbox from '@/components/ui/Checkbox/Checkbox';
import Input from '@/components/ui/Input/Input';
import DropdownIcon from '@/assets/icons/dropdown-icon.svg';

export type ListItem = { label: string; value: string };

type SearchableMultiSelectListboxProps = {
  label: string;
  description?: string;
  items: ListItem[];
  selectedItems: ListItem[];
  onSelectedItemsChange: (items: ListItem[]) => void;
  placeholder?: string;
};

export default function SearchableMultiSelectListbox({
  label,
  description,
  items,
  selectedItems,
  onSelectedItemsChange,
  placeholder = 'Search...',
}: SearchableMultiSelectListboxProps) {
  const [isListOpen, setIsListOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null,
  );

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  useEffect(() => {
    setPortalContainer(document.body);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        containerRef.current?.contains(target) ||
        inputRef.current?.contains(target)
      )
        return;
      setIsListOpen(false);
      setSearchQuery('');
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

      setTimeout(() => searchInputRef.current?.focus(), 0);

      return () => {
        window.removeEventListener('resize', updatePosition);
        window.removeEventListener('scroll', updatePosition, true);
      };
    }
  }, [isListOpen]);

  const toggleItem = (item: ListItem) => {
    const isSelected = selectedItems.some((i) => i.value === item.value);
    const updated = isSelected
      ? selectedItems.filter((i) => i.value !== item.value)
      : [...selectedItems, item];
    onSelectedItemsChange(updated);
  };

  const selectedLabels =
    selectedItems.length > 0
      ? selectedItems.map((i) => i.label).join(', ')
      : 'Select';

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
      <div className={style.searchContainer}>
        <Input
          ref={searchInputRef}
          type={'text'}
          placeholder={placeholder}
          value={searchQuery}
          onChange={(value) => setSearchQuery(value)}
        />
      </div>

      {filteredItems.length > 0 ? (
        filteredItems.map((item) => {
          const isChecked = selectedItems.some((i) => i.value === item.value);
          return (
            <div
              className={style.listRow}
              key={item.value}
              onClick={() => toggleItem(item)}
            >
              <div className={style.listRowIconContainer}>
                <Checkbox
                  checked={isChecked}
                  onChange={() => toggleItem(item)}
                />
              </div>
              <p className={style.listRowText}>{item.label}</p>
            </div>
          );
        })
      ) : (
        <p className={style.noResultsText}>No results found</p>
      )}
    </div>
  );

  return (
    <div className={style.viewContainer} data-interactive="true">
      <p className={style.label}>{label}</p>
      {description && <p className={style.description}>{description}</p>}

      <div
        ref={inputRef}
        className={style.listboxInput}
        onClick={() => setIsListOpen((prev) => !prev)}
      >
        <span
          className={style.listboxInputText}
          style={{ color: !selectedItems.length ? '#A1A1AA' : undefined }}
        >
          {selectedLabels}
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
