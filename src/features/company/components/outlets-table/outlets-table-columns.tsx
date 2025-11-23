import { createColumnHelper } from '@tanstack/react-table';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Avatar } from '@/components/ui/avatar';
import { OutletBusinessType } from '@/features/company/components/outlets-table/outlet-business-type';
import { OutletStatusBadge } from '@/features/company/components/outlets-table/outlet-status-badge';
import { formatOutletAddress } from '@/features/company/utils';
import { removeLeadingOneFromPhone } from '@/utils/format-phone';

const columnHelper = createColumnHelper<IOutlet>();

export const outletTableColumns = [
  columnHelper.accessor('company.name', {
    id: 'companyName',
    header: 'Company name',
    meta: {
      headerClassName: 'min-w-[140px] md:min-w-auto',
    },
    cell: ({ row }) => (
      <div className="flex items-center">
        <Avatar
          photo={row.original.company.logo_url}
          placeholderFallback="company"
        />
        <p className="ml-3">{row.original.company.name}</p>
      </div>
    ),
  }),
  columnHelper.accessor('name', {
    id: 'outlet',
    header: 'Outlet',
    cell: ({ row }) => <p>{row.original.name}</p>,
  }),
  columnHelper.display({
    id: 'outletContact',
    header: 'Outlet contact',
    cell: ({ row }) => (
      <div>
        <p>{row.original.email}</p>
        <p>{removeLeadingOneFromPhone(row.original.phone_number)}</p>
      </div>
    ),
  }),
  columnHelper.display({
    id: 'mainManagerContact',
    header: 'Main managers contacts',
    cell: ({ row }) => {
      const mainManagersList = row.original.main_managers ?? [];

      if (!mainManagersList.length) return <p>/</p>;

      return (
        <div className="space-y-2">
          {(row.original.main_managers ?? []).map((manager) => {
            return (
              <div key={manager.id}>
                <p>{manager?.full_name || '/'}</p>
                <p>{removeLeadingOneFromPhone(manager?.phone_number || '')}</p>
              </div>
            );
          })}
        </div>
      );
    },
  }),
  columnHelper.accessor('type', {
    id: 'businessType',
    header: 'Business type',
    cell: ({ row }) => {
      return <OutletBusinessType outletBusinessType={row.original.type} />;
    },
  }),
  columnHelper.display({
    id: 'businessAddress',
    header: 'Business address',
    cell: ({ row }) => {
      const formattedAddress = formatOutletAddress({
        street_number: row.original.street_number,
        street: row.original.street,
        city: row.original.city,
        state: row.original.state,
        country: row.original.country,
        zip: row.original.zip,
      });

      return <p>{formattedAddress}</p>;
    },
  }),
  columnHelper.accessor('status', {
    id: 'outletStatus',
    header: 'Outlet status',
    cell: ({ row }) => {
      return <OutletStatusBadge outletStatus={row.original.status || ''} />;
    },
  }),
];
