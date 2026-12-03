'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Heart, MessageCircle, User, Home } from 'lucide-react';
import type { UserPayload } from '@/lib/auth-server';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/components/layout/Sidebar/providers';

export function SidebarNavLinks({ user }: { user: UserPayload | null }) {
  const pathname = usePathname();
  const { isCollapsed } = useSidebar();

  const navItems = [
    { name: 'Главная', href: '/', icon: Home },
    { name: 'Поиск', href: '/search', icon: Search },
    { name: 'Матчи', href: '/matches', icon: Heart, badge: '12' },
    { name: 'Чаты', href: '/chats', icon: MessageCircle, badge: '99+' },
    { name: 'Профиль', href: user ? `/user/${user?.username}` : '/login', icon: User },
  ];

  return (
    <nav className="mx-4 flex flex-col gap-1 font-normal">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));

        return (
          <Link
            className={cn(
              'group relative flex items-center justify-between rounded-lg px-3 py-3 transition-colors duration-200 outline-none',
              isActive
                ? 'bg-accent-dark text-text-main'
                : 'text-text-muted hover:bg-accent-dark/60',
            )}
            key={item.name}
            href={item.href}
            title={isCollapsed ? item.name : undefined}
          >
            <div className={cn('flex items-center', !isCollapsed && 'gap-3')}>
              <item.icon className="h-6 w-6 shrink-0" />
              {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
            </div>

            {!isCollapsed && item.badge && (
              <span className="text-sm font-medium">{item.badge}</span>
            )}

            {isCollapsed && item.badge && (
              <span className="bg-error absolute top-2 right-2 h-2 w-2 rounded-full" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
