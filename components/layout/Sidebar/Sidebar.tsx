'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { use } from 'react';
import type { UserPayload } from '@/lib/auth-server';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/components/layout/Sidebar/providers';
import { SidebarUser, SidebarNavLinks } from '@/components/layout/Sidebar';

export function Sidebar({
  currentUserPromise,
}: {
  currentUserPromise: Promise<UserPayload | null>;
}) {
  const currentUser = use(currentUserPromise);
  const { isCollapsed, toggle } = useSidebar();
  const Chevron = isCollapsed ? ChevronRight : ChevronLeft;

  return (
    <aside
      className={cn(
        'bg-bg-card border-border relative flex h-full shrink-0 flex-col gap-8 border-r',
        isCollapsed ? 'w-20' : 'w-60',
      )}
    >
      <div className={cn('flex items-center', isCollapsed ? 'my-6 justify-center' : 'm-6')}>
        <Link
          className="flex items-center gap-3"
          href="/"
        >
          <Image
            src="/icon.svg"
            width={32}
            height={32}
            alt="Quips"
            priority
          />
          {!isCollapsed && (
            <span className="text-2xl font-semibold tracking-widest whitespace-nowrap uppercase">
              quips
            </span>
          )}
        </Link>
      </div>
      <div className="flex flex-1 flex-col">
        <SidebarNavLinks user={currentUser} />

        <div className="mt-auto">
          <div className="border-border h-0 border-t" />
          <SidebarUser user={currentUser} />
        </div>
      </div>
      <button
        className="border-border bg-bg-card text-text-muted hover:text-text-main absolute top-1/2 -right-3 z-10 flex -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border transition-colors"
        type="button"
        onClick={toggle}
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? 'Развернуть панель' : 'Свернуть панель'}
      >
        <Chevron className="h-5 w-5" />
      </button>
    </aside>
  );
}
