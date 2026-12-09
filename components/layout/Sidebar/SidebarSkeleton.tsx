import { cn } from '@/lib/utils';

export function SidebarSkeleton({ isCollapsed = false }: { isCollapsed?: boolean }) {
  return (
    <aside
      className={cn(
        'bg-bg-card border-border flex h-full shrink-0 flex-col gap-18 border-r transition-[width] duration-300',
        isCollapsed ? 'w-20' : 'w-60',
      )}
    >
      <div className={cn('flex items-center pt-8', isCollapsed ? 'justify-center' : 'pl-6')}>
        <div className="h-8 w-8 animate-pulse rounded bg-gray-700" />
        {!isCollapsed && <div className="ml-3 h-8 w-28 animate-pulse rounded bg-gray-700" />}
      </div>

      <div className="flex flex-1 flex-col">
        <nav className={cn('flex flex-col gap-1', isCollapsed ? 'mx-2' : 'mx-4')}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              className={cn(
                'flex items-center px-2 py-3',
                isCollapsed ? 'justify-center' : 'justify-between',
              )}
              key={i}
            >
              <div className={cn('flex items-center', !isCollapsed && 'gap-3')}>
                <div className="h-6 w-6 animate-pulse rounded bg-gray-700" />
                {!isCollapsed && <div className="h-4 w-24 animate-pulse rounded bg-gray-700" />}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
