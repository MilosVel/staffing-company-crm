import { createColumnHelper } from '@tanstack/react-table';

import type { IOutletMember } from '@/api/crm/dto/outlet-dto';
import { Avatar } from '@/components/ui/avatar';
import { OutletAssignedMemberPositionButton } from '@/features/company/components/outlet-details/members/outlet-assigned-member-position-button';

const columnHelper = createColumnHelper<IOutletMember>();

export const outletAssignedMembersTableColumn = [
  columnHelper.accessor('member_name', {
    id: 'name',
    header: 'Name',
    meta: {
      headerClassName: 'w-1/3',
    },
    cell: ({ row }) => (
      <div className="flex items-center gap-x-3">
        <Avatar photo={row.original.photo_url || ''} />
        <p className="font-medium">{row.original.member_name}</p>
      </div>
    ),
  }),
  columnHelper.accessor('outlet_member_positions', {
    id: 'positions',
    header: 'Positions in outlet',
    cell: ({ row, table }) => (
      <div className="flex flex-wrap gap-2">
        {row.original.outlet_member_positions?.map((position) => (
          <OutletAssignedMemberPositionButton
            key={`${row.original.member_id}-${position.member_position.position_id}`}
            position={position}
            onPositionClick={() => {
              table?.options?.meta?.handleToggleOutletMemberPosition?.(
                position,
                row.original.member_id,
              );
            }}
          />
        ))}
      </div>
    ),
  }),
];
