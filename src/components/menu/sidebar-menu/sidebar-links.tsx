import { useLocation } from 'react-router';

import { useSidebar } from '@/hooks';
import { getBasePath } from '@/utils/path';
import { cn } from '@/utils/theme';

type SidebarLinksProps = {
  onSidebarItemClick: (path: string) => VoidFunction;
};

export function SidebarLinks({ onSidebarItemClick }: SidebarLinksProps) {
  const { pathname } = useLocation();
  const { sidebarAppLinks } = useSidebar();

  return (
    <ul className="flex flex-col gap-6">
      {sidebarAppLinks.map((group, index) => {
        return (
          <div key={group.title} className="mt-4 pb-3 3xl:mt-6">
            <h2
              className={cn(
                'mb-2 truncate px-6 text-xs font-normal uppercase tracking-widest 2xl:px-8',
                index !== 0 && 'mt-6 3xl:mt-7',
              )}
            >
              {group.title}
            </h2>
            <ul className="">
              {group.data.map((item) => {
                const Icon = item.icon;

                const currentItemBasePath = getBasePath(item.path);
                const isPathActive = pathname.startsWith(currentItemBasePath);

                return (
                  <li
                    key={item.name}
                    onClick={onSidebarItemClick(item.path)}
                    className={cn(
                      'group relative mx-3 my-0.5 flex items-center justify-between rounded-md px-3 py-2 font-medium lg:my-1 2xl:mx-5 2xl:my-2 cursor-pointer',
                      isPathActive
                        ? 'text-primary before:absolute before:-start-3 before:top-1/2 before:-translate-y-1/2 before:block before:h-4/5 before:w-1 before:rounded-ee-md before:rounded-se-md before:bg-primary 2xl:before:-start-5'
                        : 'text-muted-foreground transition-colors duration-200 hover:bg-accent/50 hover:text-foreground',
                    )}
                  >
                    <div className="flex items-center truncate">
                      <Icon
                        className={cn(
                          'me-2 inline-flex h-5 w-5 items-center justify-center rounded-md [&>svg]:h-[20px] [&>svg]:w-[20px]',
                          isPathActive
                            ? 'text-primary'
                            : 'text-muted-foreground group-hover:text-foreground',
                        )}
                        strokeWidth={1}
                      />
                      <span className="truncate">{item.name}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </ul>
  );
}
