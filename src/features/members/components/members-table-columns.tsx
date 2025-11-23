import { createColumnHelper } from '@tanstack/react-table';
import { Trash2 } from 'lucide-react';

import type { IMember } from '@/api/crm/dto/base-dto';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DeleteMember } from '@/features/members/components/member-details/member-profile/delete-member';
import { MemberPositionsList } from '@/features/members/components/member-positions-list';
import { MemberStatusBadge } from '@/shared/components/member-status-badge';
import { MEMBER_STATUS } from '@/shared/constants';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

const columnHelper = createColumnHelper<IMember>();

export const membersTableColumns = [
  columnHelper.display({
    id: 'member',
    header: 'Member',
    meta: {
      headerClassName: 'min-w-[170px] md:min-w-auto',
    },
    cell: ({ row }) => (
      <div className="flex items-center">
        <Avatar photo={row.original.photo_url || ''} />
        <div>
          <p className="ml-3">
            {row.original.first_name} {row.original.middle_name}{' '}
            {row.original.last_name}
          </p>
          <p className="ml-3">{row.original.birth_date}</p>
        </div>
      </div>
    ),
  }),

  columnHelper.display({
    id: 'contact',
    header: 'Contact',
    cell: ({ row }) => (
      <div>
        <p>{row.original.email}</p>
        <p>{removeLeadingOneFromPhone(row.original.phone)}</p>
      </div>
    ),
  }),

  columnHelper.accessor('positions', {
    id: 'positions',
    header: 'Positions',
    cell: ({ row }) => {
      return <MemberPositionsList memberPositions={row.original.positions} />;
    },
  }),
  columnHelper.accessor('zip', {
    id: 'zip_code',
    header: 'Working from Area',
    cell: ({ row }) => {
      return (
        <p>
          {row.original?.zip}
          {row.original?.country && (
            <span className="ml-0.5">{`(${row.original.country})`}</span>
          )}
        </p>
      );
    },
  }),
  columnHelper.accessor('status', {
    id: 'status',
    header: 'Status',
    cell: ({ row }) => {
      return <MemberStatusBadge memberStatus={row.original.status} />;
    },
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({ row }) => {
      const canDeleteMember =
        row.original?.status === MEMBER_STATUS.UNVERIFIED ||
        row.original?.status === MEMBER_STATUS.INCOMPLETE_PROFILE;
      return (
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          {canDeleteMember && (
            <DeleteMember
              memberName={`${row.original?.first_name} ${row.original?.middle_name || ''} ${row.original?.last_name}`}
              memberId={row.original?.id as number}
              triggerButton={
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent size-7"
                  type="button"
                >
                  <Trash2 className="size-4" strokeWidth={1.5} />
                </Button>
              }
            />
          )}
        </div>
      );
    },
  }),
];
