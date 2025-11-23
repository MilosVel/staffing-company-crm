import { createColumnHelper } from '@tanstack/react-table';
import { Pencil, Trash2 } from 'lucide-react';

import type { IManageMemberOutletPositionPrice } from '@/api/members/dto/members-dto';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { DeleteMemberOutletPositionForm } from '@/features/members/components/member-details/outlets-positions/delete-member-outlet-position-form';
import { UpdateMemberOutletPositionForm } from '@/features/members/components/member-details/outlets-positions/update-member-outlet-position-form';
import { formatCurrency } from '@/utils/format-currency';
import { formatISOString } from '@/utils/format-date';

const columnHelper = createColumnHelper<IManageMemberOutletPositionPrice>();

export const memberOutletPositionsTableColumns = [
  columnHelper.accessor('outlet_name', {
    id: 'outlet_name',
    header: 'Outlet',
    cell: ({ row }) => <p>{row.original.outlet_name}</p>,
  }),
  columnHelper.accessor('position.name', {
    id: 'position',
    header: 'Position',
    cell: ({ row }) => <p>{row.original.position.name}</p>,
  }),
  columnHelper.accessor('hourly_rate', {
    id: 'hourly_rate',
    header: 'Hourly rate',
    cell: ({ row }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.hourly_rate)}</p>
        {row.original.future_hourly_rate &&
          row.original.future_hourly_rate_valid_from && (
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_hourly_rate)} from{' '}
              {formatISOString({
                date: row.original.future_hourly_rate_valid_from,
                timezone: row.original.outlet_timezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          )}
      </div>
    ),
  }),
  columnHelper.accessor('special_hourly_rate', {
    id: 'special_hourly_rate',
    header: 'Special rate',
    cell: ({ row }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.special_hourly_rate)}</p>
        {row.original.future_special_hourly_rate &&
          row.original.future_special_hourly_rate_valid_from && (
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_special_hourly_rate)} from{' '}
              {formatISOString({
                date: row.original.future_special_hourly_rate_valid_from,
                timezone: row.original.outlet_timezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          )}
      </div>
    ),
  }),
  columnHelper.accessor('hourly_charge', {
    id: 'hourly_charge',
    header: 'Hourly charge',
    cell: ({ row }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.hourly_charge)}</p>
        {row.original.future_hourly_charge &&
          row.original.future_hourly_charge_valid_from && (
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_hourly_charge)} from{' '}
              {formatISOString({
                date: row.original.future_hourly_charge_valid_from,
                timezone: row.original.outlet_timezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
          )}
      </div>
    ),
  }),
  columnHelper.accessor('special_hourly_charge', {
    id: 'special_hourly_charge',
    header: 'Special charge',
    cell: ({ row }) => (
      <div className="tabular-nums">
        <p>{formatCurrency(row.original.special_hourly_charge)}</p>
        {row.original.future_special_hourly_charge &&
          row.original.future_special_hourly_charge_valid_from && (
            <p className="text-primary font-lexend text-xs">
              {formatCurrency(row.original.future_special_hourly_charge)} from{' '}
              {formatISOString({
                date: row.original.future_special_hourly_charge_valid_from,
                timezone: row.original.outlet_timezone,
                formatOption: 'M/d/yyyy',
              })}
            </p>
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
        <div className="flex items-center gap-x-5">
          <WithContentPolicyGuard isPolicyValid={meta?.permissions?.write}>
            <UpdateMemberOutletPositionForm
              position={row.original}
              triggerButton={
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent size-7"
                >
                  <Pencil className="size-4" strokeWidth={1.5} />
                </Button>
              }
            />
          </WithContentPolicyGuard>
          <WithContentPolicyGuard isPolicyValid={meta?.permissions?.delete}>
            <DeleteMemberOutletPositionForm
              position={row.original}
              triggerButton={
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent size-7"
                >
                  <Trash2 className="size-4" strokeWidth={1.5} />
                </Button>
              }
            />
          </WithContentPolicyGuard>
        </div>
      );
    },
  }),
];
