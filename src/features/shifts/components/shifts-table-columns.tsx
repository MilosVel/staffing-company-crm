import { createColumnHelper } from '@tanstack/react-table';

import type { IShift } from '@/api/crm/dto/shifts-dto';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatOutletAddress } from '@/features/company/utils';
import { getShiftCardStyle } from '@/features/shifts/utils/get-shift-status';
import { BREAK_TYPE } from '@/shared/constants';
import { formatFixedBreak } from '@/shared/utils';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatCurrency } from '@/utils/format-currency';
import { formatISOString } from '@/utils/format-date';
import { formatMinutesInFullTime } from '@/utils/format-time';
import { cn } from '@/utils/theme';

const columnHelper = createColumnHelper<IShift>();

export const shiftsTableColumns = [
  columnHelper.display({
    id: 'address',
    header: 'Address',
    meta: {
      headerClassName: 'min-w-[140px] md:min-w-[160px] max-w-[200px]',
    },
    cell: ({ row }) => (
      <div>
        <p className="font-medium whitespace-pre-wrap">
          {formatOutletAddress(row.original.address)}
        </p>
        <div className="mt-2">
          <p className="font-lexend">
            Location:{' '}
            <span className="font-inter">
              {convertUppercaseToCapitalize(
                row.original.location.location_type,
              )}
            </span>
          </p>
          <p className="font-lexend">
            Parking:{' '}
            <span className="font-inter">
              {convertUppercaseToCapitalize(row.original.location.parking_type)}
            </span>
          </p>
        </div>
      </div>
    ),
  }),

  columnHelper.display({
    id: 'start_time',
    header: 'Time From - To',
    meta: {
      headerClassName: 'min-w-[220px] max-w-[220px]',
    },
    cell: ({ row }) => (
      <div className="flex flex-col">
        <p className="font-medium">
          {formatISOString({
            date: row.original.shift_hours.start_time,
            formatOption: 'eee, M/d, h:mm a',
            timezone: row.original.shift_hours.timezone,
          })}{' '}
          <br />
          {formatISOString({
            date: row.original.shift_hours.end_time,
            formatOption: 'eee, M/d, h:mm a',
            timezone: row.original.shift_hours.timezone,
          })}
        </p>
        {row.original.is_overnight && (
          <Badge variant="outlineWarning" className="w-fit mt-1.5">
            Overnight
          </Badge>
        )}
      </div>
    ),
  }),

  columnHelper.display({
    id: 'member_name',
    header: 'Member',
    meta: {
      headerClassName: 'min-w-[150px] max-w-[200px]',
    },
    cell: ({ row }) => {
      if (!row.original.member) {
        return (
          <p className="text-warning whitespace-pre-wrap">
            No members assigned
          </p>
        );
      }

      return (
        <div className="flex items-center">
          <div className="flex -space-x-2 mr-3">
            <Avatar
              photo={row.original.member.photo_url || ''}
              className="w-6 h-6 border-2 border-white"
              placeholderFallback="user"
            />
          </div>
          <div>
            <p className="font-medium">
              {row.original.member.first_name}{' '}
              {row.original.member?.middle_name} {row.original.member.last_name}
            </p>
          </div>
        </div>
      );
    },
  }),

  columnHelper.accessor('position.position_name', {
    id: 'position',
    header: 'Position',
    meta: {
      headerClassName: 'min-w-[140px] max-w-[160px]',
    },
    cell: ({ row }) => (
      <div>
        <p className="font-medium">{row.original.position.position_name}</p>
        <div>
          <p className="mt-2 font-lexend whitespace-pre-wrap">
            What to wear:{' '}
            <span className="font-inter">
              {row.original.position.apparel_description
                ? row.original.position.apparel_description
                : [
                    row.original.position.apparel_upper_name,
                    row.original.position.apparel_lower_name,
                    row.original.position.apparel_footwear_name,
                  ].join(', ')}
            </span>
          </p>
        </div>
      </div>
    ),
  }),

  columnHelper.accessor('type', {
    id: 'shift_type',
    header: 'Shift Type',
    meta: {
      headerClassName: 'min-w-[90px] max-w-[120px]',
    },
    cell: ({ row }) => (
      <p className="font-medium">
        {convertUppercaseToCapitalize(row.original.type)}
      </p>
    ),
  }),

  columnHelper.accessor('status', {
    id: 'status',
    header: 'Status',
    meta: {
      headerClassName: 'min-w-[90px] max-w-[120px]',
    },
    cell: ({ row }) => {
      const style = getShiftCardStyle(row.original.status);

      return (
        <p className={cn(style.text)}>
          {convertUppercaseToCapitalize(row.original.status)}
        </p>
      );
    },
  }),

  columnHelper.display({
    id: 'clock_in_out',
    header: 'Clock In/Out',
    meta: {
      headerClassName: 'min-w-[110px] max-w-[150px]',
    },
    cell: ({ row }) => (
      <div>
        <div className="mb-1">
          <p className="text-muted-foreground">Clock in: </p>
          <p>
            {row.original.clock_in_time
              ? formatISOString({
                  date: row.original.clock_in_time,
                  formatOption: 'h:mm a',
                  timezone: row.original.shift_hours.timezone,
                })
              : 'Not clocked in'}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Clock out: </p>
          <p>
            {row.original.clock_out_time
              ? formatISOString({
                  date: row.original.clock_out_time,
                  formatOption: 'h:mm a',
                  timezone: row.original.shift_hours.timezone,
                })
              : 'Not clocked out'}
          </p>
        </div>
      </div>
    ),
  }),

  columnHelper.display({
    id: 'rates',
    header: 'Charge/Rate per Hour',
    meta: {
      headerClassName: 'min-w-[120px] max-w-[160px]',
    },
    cell: ({ row }) => (
      <div>
        <div className="mb-1">
          <p className="text-muted-foreground">Charge: </p>
          <p className="font-medium">
            {row.original.no_charge
              ? 'No charge'
              : `${formatCurrency(row.original.rate.hourly_charge)}/hr`}
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Rate: </p>
          <p className="font-medium">
            {row.original.no_rate
              ? 'No rate'
              : `${formatCurrency(row.original.rate.hourly_rate)}/hr`}
          </p>
        </div>
      </div>
    ),
  }),

  columnHelper.display({
    id: 'break_type',
    header: 'Break Type',
    meta: {
      headerClassName: 'min-w-[90px] max-w-[130px] whitespace-pre-wrap',
    },
    cell: ({ row }) => {
      const outletBreak =
        row.original.break_type === BREAK_TYPE.FIXED
          ? formatFixedBreak(
              row.original.break_duration_in_minutes,
              row.original.break_after_work_period_in_minutes,
            )
          : `${convertUppercaseToCapitalize(row.original.break_type)} break`;

      return <p>{outletBreak}</p>;
    },
  }),

  columnHelper.display({
    id: 'total_break',
    header: 'Total Break',
    meta: {
      headerClassName: 'min-w-[100px] max-w-[140px]',
    },
    cell: ({ row }) => {
      return (
        <p className="font-medium">
          {row.original.total_break_in_minutes
            ? formatMinutesInFullTime(row.original.total_break_in_minutes)
                .fullTime
            : '/'}
        </p>
      );
    },
  }),

  columnHelper.display({
    id: 'geofence',
    header: 'Geofence',
    meta: {
      headerClassName: 'min-w-[90px] max-w-[130px]',
    },
    cell: ({ row }) => (
      <p className="font-medium whitespace-pre-wrap">
        {row.original.geofence_radius_in_meters
          ? `${row.original.geofence_radius_in_meters}m`
          : 'Geofence is not defined'}
      </p>
    ),
  }),

  columnHelper.display({
    id: 'instant_payment',
    header: 'Instant Payment',
    meta: {
      headerClassName: 'min-w-[100px] max-w-[140px]',
    },
    cell: ({ row }) => {
      const paymentText = row.original.instant_payment ? 'Yes' : 'No';
      return <p className="font-medium">{paymentText}</p>;
    },
  }),

  columnHelper.display({
    id: 'hours_roundup',
    header: 'Minimum hours roundup',
    meta: {
      headerClassName: 'min-w-[110px] max-w-[160px]',
    },
    cell: ({ row }) => {
      return (
        <div>
          <div className="mb-1">
            <span className="text-muted-foreground">Charge: </span>
            <span className="font-medium">
              {row.original.no_minimum_roundup_charge ? 'Yes' : 'No'}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Rate: </span>
            <span className="font-medium">
              {row.original.no_minimum_roundup_rate ? 'Yes' : 'No'}
            </span>
          </div>
        </div>
      );
    },
  }),

  columnHelper.display({
    id: 'pending_requests',
    header: 'Pending Requests',
    meta: {
      headerClassName: 'min-w-[110px] max-w-[150px]',
    },
    cell: ({ row }) => (
      <div>
        {row.original.pending_requests > 0 ? (
          <Badge variant="outlineWarning">
            {row.original.pending_requests} pending
          </Badge>
        ) : (
          <p>None</p>
        )}
      </div>
    ),
  }),
];
