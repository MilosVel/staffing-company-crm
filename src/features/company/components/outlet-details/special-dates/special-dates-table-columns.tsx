import { createColumnHelper } from '@tanstack/react-table';
import { Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DeleteSpecialDateForm } from '@/features/company/components/outlet-details/special-dates/delete-special-date-form';
import type { IFormattedSpecialDate } from '@/features/company/components/outlet-details/types';

const columnHelper = createColumnHelper<IFormattedSpecialDate>();

export const specialDatesTableColumns = [
  columnHelper.display({
    id: 'date',
    header: 'Date',
    cell: ({ row }) => {
      return <div className="text-md">{row.original.formattedDate}</div>;
    },
  }),
  columnHelper.display({
    id: 'actions',
    cell: ({ row }) => {
      return (
        <div className="flex justify-end px-4">
          <DeleteSpecialDateForm
            date={row.original.date}
            formattedDate={row.original.formattedDate}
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
        </div>
      );
    },
  }),
];
