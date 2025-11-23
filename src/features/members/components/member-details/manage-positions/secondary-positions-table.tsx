import { Trash2 } from 'lucide-react';

import type { IMemberPosition } from '@/api/crm/dto/base-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { usePermissionsData } from '@/store';
import { cn } from '@/utils/theme';

type SecondaryPositionsTableProps = {
  positions: IMemberPosition[];
  onDeleteClick: (position: IMemberPosition) => void;
};

const TABLE_COLUMNS = [
  { id: 'position', label: 'Position', className: 'w-3/4' },
  { id: 'actions', label: '', className: 'w-1/4 text-center' },
];

export function SecondaryPositionsTable({
  positions,
  onDeleteClick,
}: SecondaryPositionsTableProps) {
  const { permissions } = usePermissionsData();

  return (
    <div className="mb-6 mt-8">
      <h3 className="text-sm font-medium mb-2">Secondary Positions</h3>
      <div className="border rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="hover:bg-accent/50">
                {TABLE_COLUMNS.map((column) => (
                  <th
                    key={column.id}
                    className={cn(
                      'px-4 h-10 text-left text-xs font-medium text-muted-foreground whitespace-nowrap',
                      column.className,
                    )}
                  >
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {positions.map((position) => (
                <tr
                  key={position.position_id}
                  className="border-t hover:bg-accent/50"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium">{position?.position?.name}</p>
                  </td>
                  <WithContentPolicyGuard
                    isPolicyValid={permissions?.member?.member_position?.delete}
                  >
                    <td className="px-4 py-3">
                      <div className="flex justify-center">
                        <Button
                          variant="outline"
                          size="icon"
                          className="bg-transparent size-7"
                          type="button"
                          onClick={() => onDeleteClick(position)}
                        >
                          <Trash2 className="size-4" strokeWidth={1.5} />
                        </Button>
                      </div>
                    </td>
                  </WithContentPolicyGuard>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
