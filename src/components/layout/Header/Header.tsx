'use client';

import {
  activeItemLine,
  header,
  headerLeftContainer,
  logo,
  navigationItem,
  navigationItemContainer,
  navigationItemsRow,
  navigationItemText,
} from '@/components/layout/Header/Header.css';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import UserMenu from '@/components/layout/Header/UserMenu';

const navigationItems = [
  { href: '/', label: 'Home' },
  { href: '/destinations', label: 'Destinations' },
  { href: '/credentials', label: 'Credentials' },
  { href: '/tasks', label: 'Tasks' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className={header}>
      <div className={headerLeftContainer}>
        <Link href="/">
          <Image
            src="/logos/main-logo.png"
            alt="Logo"
            width={30}
            height={30}
            className={logo}
          />
        </Link>

        <div className={navigationItemsRow}>
          {navigationItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <div key={item.href} className={navigationItemContainer}>
                <Link href={item.href} className={navigationItem}>
                  <span className={navigationItemText}>{item.label}</span>
                </Link>
                {isActive && <div className={activeItemLine}></div>}
              </div>
            );
          })}
        </div>
      </div>

      <UserMenu />
    </header>
  );
}
