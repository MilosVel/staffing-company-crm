import { createColumnHelper } from '@tanstack/react-table';

import type { IOutletPosition } from '@/api/crm/dto/outlet-dto';
import { CustomPositionsTableActions } from '@/features/company/components/outlet-details/positions/custom-positions/custom-positions-table-actions';
import type { PermissionMode } from '@/store/permissions/initial-state';
import { formatCurrency } from '@/utils/format-currency';
import { formatISOString } from '@/utils/format-date';

const columnHelper = createColumnHelper<IOutletPosition>();

export const customPositionsTableColumns = [
  columnHelper.accessor('position.name', {
    header: 'Position Name',
    cell: ({ row }) => row.original.position.name,
    meta: {
      headerClassName: 'min-w-[130px]',
    },
  }),
  columnHelper.accessor('hourly_rate', {
    header: 'Hourly rate',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.hourly_rate)}</p>
        {row.original.future_hourly_rate && (
          <div>
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_hourly_rate)} from{' '}
              {formatISOString({
                date: row.original.future_hourly_rate_valid_from,
                timezone: meta?.outletTimezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          </div>
        )}
      </div>
    ),
  }),
  columnHelper.accessor('special_hourly_rate', {
    header: 'Special hourly rate',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.special_hourly_rate)}</p>
        {row.original.future_special_hourly_rate && (
          <div>
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_special_hourly_rate)} from{' '}
              {formatISOString({
                date: row.original.future_special_hourly_rate_valid_from,
                timezone: meta?.outletTimezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          </div>
        )}
      </div>
    ),
  }),
  columnHelper.accessor('hourly_charge', {
    header: 'Hourly charge',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.hourly_charge)}</p>
        {row.original.future_hourly_charge && (
          <div>
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_hourly_charge)} from{' '}
              {formatISOString({
                date: row.original.future_hourly_charge_valid_from,
                timezone: meta?.outletTimezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          </div>
        )}
      </div>
    ),
  }),
  columnHelper.accessor('special_hourly_charge', {
    header: 'Special hourly charge',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.special_hourly_charge)}</p>
        {row.original.future_special_hourly_charge && (
          <div>
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_special_hourly_charge)} from{' '}
              {formatISOString({
                date: row.original.future_special_hourly_charge_valid_from,
                timezone: meta?.outletTimezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          </div>
        )}
      </div>
    ),
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({
      row,
      table: {
        options: { meta },
      },
    }) => {
      return (
        <CustomPositionsTableActions
          data={row.original}
          permissions={meta?.permissions as PermissionMode}
        />
      );
    },
  }),
];
