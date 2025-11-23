import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table/table';

const COLUMN_COUNT = 8;
const DAY_COUNT = 7;
const SHIFTS_PER_DAY = 2;
const COLUMN_INDICES = Array.from({ length: COLUMN_COUNT }, (_, i) => i);
const SHIFT_INDICES = Array.from({ length: SHIFTS_PER_DAY }, (_, i) => i);

export function ShiftsTableLoader() {
  return (
    <div className="border-t border-b rounded-none overflow-hidden bg-white">
      <div className="relative overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="sticky-left-column z-10 bg-popover w-40 min-w-40 text-[12px]">
                Date & Statistics
              </TableHead>
              {COLUMN_INDICES.map((index) => (
                <TableHead
                  key={index}
                  className="text-[12px] bg-popover z-20 min-w-[140px]"
                >
                  <Skeleton className="h-4 w-20" />
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: DAY_COUNT }, (_, dayIndex) =>
              SHIFT_INDICES.map((shiftIndex) => (
                <TableRow key={`${dayIndex}-${shiftIndex}`}>
                  {shiftIndex === 0 && (
                    <TableCell
                      className="sticky-left-column p-0 z-10 w-40 min-w-40 bg-popover"
                      rowSpan={SHIFTS_PER_DAY}
                    >
                      <div className="h-full rounded-none flex flex-col justify-center p-4">
                        <Skeleton className="h-5 w-32 mb-2" />
                        <div className="space-y-1">
                          <Skeleton className="h-3 w-16" />
                          <Skeleton className="h-3 w-20" />
                          <Skeleton className="h-3 w-18" />
                          <Skeleton className="h-3 w-18" />
                        </div>
                      </div>
                    </TableCell>
                  )}

                  {COLUMN_INDICES.map((colIndex) => (
                    <TableCell
                      key={colIndex}
                      className="min-w-[140px] px-3 py-2"
                    >
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-full" />
                        {colIndex % 3 !== 0 && (
                          <Skeleton className="h-3 w-3/4" />
                        )}
                      </div>
                    </TableCell>
                  ))}
                </TableRow>
              )),
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
