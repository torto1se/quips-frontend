'use client';

import { Button, ConfirmModal, toast } from '@/components/ui';
import { api } from '@/lib/api/client';
import { UserPayload } from '@/lib/auth-server';
import { LogIn, LogOut } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSidebar } from '@/components/layout/Sidebar/providers';
import { useLogout } from '@/features/auth/hooks/useLogout';

export function SidebarUser({ user }: { user: UserPayload | null }) {
  const { isCollapsed } = useSidebar();
  const { mutate: logout, isPending } = useLogout();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        setIsModalOpen(false);
      },
      onError: () => {
        setIsModalOpen(false);
      },
    });
  };

  if (!user) {
    return (
      <div className={cn('py-2', isCollapsed ? 'mx-2' : 'mx-4')}>
        <Link
          href="/login"
          title="Войти"
        >
          <Button
            className={cn(isCollapsed && 'w-full px-2')}
            variant="primary"
          >
            {isCollapsed ? <LogIn className="h-5 w-5" /> : 'Войти'}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mx-4 my-2">
        <div className="flex items-center justify-between transition-colors">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="border-accent relative h-12 w-12 shrink-0 rounded-full border bg-gray-800">
              {user.avatarUrl ? (
                <Image
                  className="rounded-full object-cover"
                  src={user.avatarUrl}
                  alt={user.username || 'User'}
                  sizes="48px"
                  fill
                />
              ) : (
                <div className="text-text-main flex h-full w-full items-center justify-center text-sm font-bold">
                  {user.username?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              <div className="bg-success absolute right-0 bottom-0.5 h-2.5 w-2.5 rounded-full" />
            </div>
            {!isCollapsed && (
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-text-main truncate text-base font-semibold">
                  {user.username || 'Пользователь'}
                </span>
                <span className="text-success text-sm">В сети</span>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button
              className="cursor-pointer"
              onClick={() => setIsModalOpen(true)}
              disabled={isPending}
              aria-label="Выйти из аккаунта"
            >
              <LogOut className="text-text-muted hover:text-text-main h-6 w-6 transition-colors" />
            </button>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={() => handleLogout()}
        title="Выйти из аккаунта?"
        confirmText="Выйти"
        isLoading={isPending}
      />
    </>
  );
}
