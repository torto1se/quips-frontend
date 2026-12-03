import { SidebarSkeleton } from '@/components/layout';
import { SidebarWrapper } from '@/components/layout/Sidebar/SidebarWrapper';
import { Suspense } from 'react';

export const instant = false;

export default async function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Suspense fallback={<SidebarSkeleton />}>
        <SidebarWrapper />
      </Suspense>
      <main className="flex-1 overflow-x-hidden overflow-y-auto">{children}</main>
    </div>
  );
}
