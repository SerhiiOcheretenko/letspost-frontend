'use client';

import { useState } from 'react';
import Image from 'next/image';
import { avatar, userButton, userMenuContainer } from './UserMenu.css';
import ProfileIcon from '@/assets/icons/profile-icon.svg';
import LogoutIcon from '@/assets/icons/logout-icon.svg';
import Dropdown from '@/components/ui/Dropdown/Dropdown';

export default function UserMenu() {
  const [open, setOpen] = useState(false);

  const logout = () => {
    fetch('/api/auth/logout', { method: 'POST' })
      .then(() => {
        window.location.href = '/login';
      })
      .catch((err) => {
        // TODO: add toast
        console.error('Logout failed:', err);
      });
  };

  return (
    <div className={userMenuContainer}>
      <button onClick={() => setOpen(!open)} className={userButton}>
        <Image
          src={'/images/avatar-placeholder.webp'}
          alt="User avatar"
          width={36}
          height={36}
          className={avatar}
          unoptimized={true}
        />
      </button>

      <Dropdown
        items={[
          {
            type: 'link',
            label: 'Profile',
            link: '/profile',
            Icon: ProfileIcon,
          },
          { type: 'separator' },
          {
            type: 'button',
            label: 'Sign Out',
            onClick: logout,
            Icon: LogoutIcon,
          },
        ]}
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
