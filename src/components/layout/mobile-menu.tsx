'use client';

import type { NavItem } from '@/i18n/types';
import { Menu, X } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';

type MobileMenuProps = {
  items: readonly NavItem[];
  cta: string;
  navLabel: string;
  openLabel: string;
  closeLabel: string;
};

export function MobileMenu({
  items,
  cta,
  navLabel,
  openLabel,
  closeLabel,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    firstLinkRef.current?.focus({ preventScroll: true });

    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, close]);

  const onButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="focus-ring rounded-lg p-2"
        onClick={() => setOpen(current => !current)}
        onKeyDown={onButtonKeyDown}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? closeLabel : openLabel}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav
        id={menuId}
        className="bg-ink/98 absolute inset-x-0 top-full border-t border-line px-5 py-6 shadow-lg"
        aria-label={navLabel}
        hidden={!open}
      >
        <ul className="flex flex-col">
          {items.map(({ id, label }, index) => (
            <li key={id}>
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                href={`#${id}`}
                className="focus-ring block w-full border-b border-line py-4 text-left text-zinc-200"
                onClick={close}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contato"
              className="focus-ring mt-4 inline-flex rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
              onClick={close}
            >
              {cta}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
