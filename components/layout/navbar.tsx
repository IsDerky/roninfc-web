'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItemsLeft = [
  { name: 'Inicio', href: '/' },
];

const navItemsRight = [
  { name: 'Partidos', href: '/partidos' },
  { name: 'Clasificación', href: '/clasificacion' },
  { name: 'Plantilla', href: '/plantilla' },
  { name: 'Noticias', href: '/noticias' },
];

const clubDropdown = [
  { name: 'Historia', href: '/club/historia' },
  { name: 'Directo', href: '/club/directo' },
];

export function Navbar() {
  const pathname = usePathname();
  const [isClubOpen, setIsClubOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isClubActive = pathname.startsWith('/club');

  return (
    <nav
      className="fixed left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10 transition-[top] duration-300"
      style={{ top: 'var(--banner-h, 0px)' }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
            <Image
              src="/ronin-logo.png"
              alt="Rōnin FC"
              width={48}
              height={48}
              priority
              className="h-10 sm:h-12 w-auto"
            />
            <span className="font-display text-2xl sm:text-3xl text-white tracking-[0.05em]">RŌNIN FC</span>
          </Link>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItemsLeft.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      relative text-sm font-medium uppercase tracking-wider
                      transition-colors duration-300
                      ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}
                      group
                    `}
                  >
                    {item.name}
                    <span
                      className={`
                        absolute -bottom-1 left-1/2 h-[2px] bg-white
                        transition-all duration-300 ease-out
                        ${isActive
                          ? 'w-full -translate-x-1/2'
                          : 'w-0 -translate-x-1/2 group-hover:w-full'
                        }
                      `}
                    />
                  </Link>
                </li>
              );
            })}

            {/* Club Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setIsClubOpen(true)}
              onMouseLeave={() => setIsClubOpen(false)}
            >
              <button
                className={`
                  relative text-sm font-medium uppercase tracking-wider
                  transition-colors duration-300 flex items-center gap-1
                  ${isClubActive ? 'text-white' : 'text-white/60 hover:text-white'}
                  group
                `}
              >
                Club
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isClubOpen ? 'rotate-180' : ''}`} />
                <span
                  className={`
                    absolute -bottom-1 left-1/2 h-[2px] bg-white
                    transition-all duration-300 ease-out
                    ${isClubActive
                      ? 'w-full -translate-x-1/2'
                      : 'w-0 -translate-x-1/2 group-hover:w-full'
                    }
                  `}
                />
              </button>

              <div
                className={`
                  absolute top-full left-0 mt-2 w-48
                  bg-black border border-white/20
                  transition-all duration-200 origin-top z-50
                  ${isClubOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}
                `}
              >
                {clubDropdown.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`
                        block px-6 py-3 text-sm uppercase tracking-wider
                        transition-colors duration-200
                        ${isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}
                      `}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </li>

            {navItemsRight.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`
                      relative text-sm font-medium uppercase tracking-wider
                      transition-colors duration-300
                      ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}
                      group
                    `}
                  >
                    {item.name}
                    <span
                      className={`
                        absolute -bottom-1 left-1/2 h-[2px] bg-white
                        transition-all duration-300 ease-out
                        ${isActive
                          ? 'w-full -translate-x-1/2'
                          : 'w-0 -translate-x-1/2 group-hover:w-full'
                        }
                      `}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            lg:hidden overflow-hidden transition-all duration-300 ease-in-out
            ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'}
          `}
        >
          <div className="flex flex-col space-y-1 pb-4">
            {navItemsLeft.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    px-4 py-3 text-sm font-medium uppercase tracking-wider
                    transition-colors duration-200
                    ${isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}
                  `}
                >
                  {item.name}
                </Link>
              );
            })}

            {navItemsRight.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    px-4 py-3 text-sm font-medium uppercase tracking-wider
                    transition-colors duration-200
                    ${isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}
                  `}
                >
                  {item.name}
                </Link>
              );
            })}

            {/* Club submenu en móvil */}
            <div className="border-t border-white/10 mt-2 pt-2">
              <div className="px-4 py-2 text-xs font-semibold text-white/40 uppercase tracking-wider">
                Club
              </div>
              {clubDropdown.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      pl-8 pr-4 py-3 text-sm font-medium uppercase tracking-wider
                      transition-colors duration-200
                      ${isActive ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'}
                    `}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
