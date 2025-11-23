import { CheckIcon } from 'lucide-react';

import type { IPermission } from '@/api/agent/dto/auth-dto';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/theme';

type PermissionsWithModesListProps = {
  permission: IPermission;
  modes: string[];
};

export function PermissionsWithModesList({
  permission,
  modes,
}: PermissionsWithModesListProps) {
  const permissionName = permission.permission.split('_').join(' ');

  return (
    <div className="flex flex-col gap-3 pb-4 md:flex-row md:items-center md:justify-between">
      <p className="capitalize font-semibold">{permissionName}</p>
      <div className="grid grid-cols-3 gap-4 md:flex">
        {modes.map((mode) => {
          const isChecked = permission.modes.includes(mode);
          return (
            <Button
              key={mode}
              variant="outline"
              className={cn(`md:w-[90px] pointer-events-none border-2`, {
                'border-primary': isChecked,
              })}
              icon={
                isChecked && <CheckIcon strokeWidth={1} className="size-5" />
              }
              withIconSpacing={false}
            >
              {mode}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
