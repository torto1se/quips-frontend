import { cookies } from 'next/headers';
import { getCurrentUser } from '@/lib/auth-server';
import { SIDEBAR_COOKIE } from '@/lib/sidebar';
import { Sidebar } from '@/components/layout/Sidebar/Sidebar';
import { SidebarProvider } from '@/components/layout/Sidebar/providers';

export async function SidebarWrapper() {
  const userPromise = getCurrentUser();
  const isCollapsed = (await cookies()).get(SIDEBAR_COOKIE)?.value === '1';

  return (
    <SidebarProvider defaultCollapsed={isCollapsed}>
      <Sidebar currentUserPromise={userPromise} />
    </SidebarProvider>
  );
}
