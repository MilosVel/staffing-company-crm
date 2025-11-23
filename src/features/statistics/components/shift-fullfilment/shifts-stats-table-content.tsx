import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table/table';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { cn } from '@/utils/theme';

type ShiftStatsTableContentProps = {
  chartData: {
    status: string;
    value: number;
    percentage: string;
    color: string;
  }[];
};

export const ShiftStatsTableContent = ({
  chartData,
}: ShiftStatsTableContentProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold text-foreground">
            Status
          </TableHead>
          <TableHead className="font-semibold text-foreground text-right">
            Count
          </TableHead>
          <TableHead className="font-semibold text-foreground text-right">
            Percentage
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {chartData.map((row, index) => (
          <TableRow
            key={row.status}
            className={cn(
              'hover:bg-muted/30 transition-colors',
              index % 2 === 0 && 'bg-muted/10',
            )}
          >
            <TableCell className="font-medium">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: row.color }}
                />
                {convertUppercaseToCapitalize(row.status)}
              </div>
            </TableCell>
            <TableCell className="text-right font-semibold">
              {row.value}
            </TableCell>
            <TableCell className="text-right text-muted-foreground">
              {row.percentage}%
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
