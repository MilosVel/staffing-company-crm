import { createColumnHelper } from '@tanstack/react-table';

import type { IMemberSpecialPrice } from '@/api/members/dto/members-dto';
import { Badge } from '@/components/ui/badge';
import { formatUnderscoreStringToCapitalize } from '@/utils/common';
import { formatCurrency } from '@/utils/format-currency';
import { formatISOString } from '@/utils/format-date';

const columnHelper = createColumnHelper<IMemberSpecialPrice>();

export const memberSpecialHistoryPriceTableColumns = [
  columnHelper.accessor('shift.outlet.name', {
    id: 'outletName',
    header: 'Outlet name',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => <p>{row.original.shift.outlet.name}</p>,
  }),
  columnHelper.accessor('shift.id', {
    id: 'shiftId',
    header: 'Shift date',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => (
      <div className="flex flex-col">
        <p className="font-medium">
          {formatISOString({
            date: row.original.shift.shift_hours.start_time,
            formatOption: 'M/d/yyyy h:mm a',
            timezone: row.original.shift.shift_hours.timezone,
          })}{' '}
          <br />
          {formatISOString({
            date: row.original.shift.shift_hours.end_time,
            formatOption: 'M/d/yyyy h:mm a',
            timezone: row.original.shift.shift_hours.timezone,
          })}
        </p>
        {row.original.shift.shift_hours.is_overnight && (
          <Badge variant="outlineWarning" className="w-fit mt-1.5">
            Overnight
          </Badge>
        )}
      </div>
    ),
  }),
  columnHelper.accessor('shift.position.position_name', {
    id: 'positionName',
    header: 'Position name',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => <p>{row.original.shift.position.position_name}</p>,
  }),
  columnHelper.accessor('hourly_charge', {
    id: 'hourlyCharge',
    header: 'Hourly charge',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => (
      <p>{`${formatCurrency(row.original.hourly_charge)}/h`}</p>
    ),
  }),
  columnHelper.accessor('hourly_rate', {
    id: 'hourlyRate',
    header: 'Hourly rate',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => <p>{`${formatCurrency(row.original.hourly_rate)}/h`}</p>,
  }),
  columnHelper.accessor('shift.price_type', {
    id: 'priceType',
    header: 'Price type',
    meta: {
      headerClassName: 'min-w-[120px]',
    },
    cell: ({ row }) => (
      <p>
        {formatUnderscoreStringToCapitalize(
          row.original.shift.rate.price_type || '',
        )}
      </p>
    ),
  }),
];
