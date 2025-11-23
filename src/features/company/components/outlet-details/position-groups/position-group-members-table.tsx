import { Trash2 } from 'lucide-react';

import type { IMemberGroupItem } from '@/api/crm/dto/outlet-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { TABLE_COLUMNS } from '@/features/company/components/outlet-details/position-groups/position-groups-config';
import { MemberStatusBadge } from '@/shared/components/member-status-badge';
import { usePermissionsData } from '@/store';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatDateToString } from '@/utils/format-date';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';
import { cn } from '@/utils/theme';

type PositionGroupMembersTableProps = {
  members: IMemberGroupItem[];
  onRemoveMember: (member: IMemberGroupItem) => void;
};

export const PositionGroupMembersTable = ({
  members,
  onRemoveMember,
}: PositionGroupMembersTableProps) => {
  const { permissions } = usePermissionsData();

  return (
    <div className="border rounded-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">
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
            {members.map((member) => (
              <tr key={member.id} className="border-t hover:bg-accent/50">
                <td className="px-4 py-3 pr-8">
                  <div className="flex items-center gap-x-4">
                    <Avatar photo={member.photo_url} />
                    <div>
                      <p className="font-medium">
                        {member.first_name} {member.middle_name}{' '}
                        {member.last_name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {member.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-muted-foreground">
                    {removeLeadingOneFromPhone(member.phone)}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-muted-foreground">
                    {formatDateToString({
                      date: new Date(member.birth_date),
                      formatOption: 'MM/dd/yyyy',
                    })}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-muted-foreground">
                    {member.zip || 'N/A'}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-muted-foreground">
                    {convertUppercaseToCapitalize(member.instant_payments)}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <MemberStatusBadge memberStatus={member?.status} />
                </td>
                <WithContentPolicyGuard
                  isPolicyValid={
                    permissions?.client_member?.outlet_position_assignment
                      ?.delete
                  }
                >
                  <td className="px-4 py-3">
                    <div className="flex justify-center">
                      <Button
                        variant="outline"
                        size="icon"
                        className="bg-transparent size-7"
                        type="button"
                        onClick={() => onRemoveMember(member)}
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
  );
};
