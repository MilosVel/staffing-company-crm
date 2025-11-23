import { Trash2 } from 'lucide-react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { formatOutletAddress } from '@/features/company/utils';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { cn } from '@/utils/theme';

type AgentOutletsTableProps = {
  outlets: IOutlet[];
  onDeleteClick: (position: IOutlet) => void;
};
const TABLE_COLUMNS = [
  { id: 'outlet', label: 'Outlet Name', className: 'w-1/5' },
  { id: 'type', label: 'Type', className: 'w-1/5' },
  { id: 'address', label: 'Address', className: 'w-2/5' },
  { id: 'actions', label: '', className: 'w-1/5 text-center' },
];
export function AgentOutletsTable({
  outlets,
  onDeleteClick,
}: AgentOutletsTableProps) {
  const { permissions } = usePermissionsData();

  return (
    <div className="mb-6 mt-8">
      <h3 className="text-sm font-medium mb-2">Outlets</h3>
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
              {outlets.map((outlet) => {
                const outletAddress = formatOutletAddress({
                  street_number: outlet.street_number,
                  street: outlet.street,
                  city: outlet.city,
                  state: outlet.state,
                  country: outlet.country,
                  zip: outlet.zip,
                });
                return (
                  <tr key={outlet.id} className="border-t hover:bg-accent/50">
                    <td className="px-4 py-3">
                      <p className="font-medium">{outlet.name}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{outlet.type}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium">{outletAddress}</p>
                    </td>
                    <WithContentPolicyGuard
                      isPolicyValid={
                        permissions?.admin?.agent_manage_accounts?.delete
                      }
                    >
                      <td className="px-4 py-3">
                        <div className="flex justify-center">
                          <Button
                            variant="outline"
                            size="icon"
                            className="bg-transparent size-7"
                            type="button"
                            onClick={() => onDeleteClick(outlet)}
                          >
                            <Trash2 className="size-4" strokeWidth={1.5} />
                          </Button>
                        </div>
                      </td>
                    </WithContentPolicyGuard>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
