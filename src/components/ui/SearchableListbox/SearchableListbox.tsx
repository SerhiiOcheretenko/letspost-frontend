'use client';

import * as style from '@/components/ui/SearchableListbox/SearchableListbox.css';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import CheckmarkIcon from '@/assets/icons/checkmark-icon.svg';
import Input from '@/components/ui/Input/Input';
import DropdownIcon from '@/assets/icons/dropdown-icon.svg';

export type ListItem = { label: string; value: string };

type SearchableListboxProps = {
  label: string;
  description?: string;
  items: ListItem[];
  selectedItem: ListItem | null;
  onSelectedItemChange: (item: ListItem) => void;
  placeholder?: string;
};

export default function SearchableListbox({
  label,
  description,
  items,
  selectedItem,
  onSelectedItemChange,
  placeholder = 'Search...',
}: SearchableListboxProps) {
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
        filteredItems.map((item, index) => (
          <div
            className={style.listRow}
            key={index}
            onClick={() => {
              onSelectedItemChange(item);
              setIsListOpen(false);
              setSearchQuery('');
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
        ))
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
