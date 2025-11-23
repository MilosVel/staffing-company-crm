import { BarChart, ChartColumnBig, Table } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch/switch';
import { useIsMobile } from '@/hooks';
import { cn } from '@/utils/theme';

import { ShiftStatsChartContent } from './shifts-stats-chart-content';
import { ShiftStatsChartSkeleton } from './shifts-stats-chart-skeleton';
import { ShiftStatsTableContent } from './shifts-stats-table-content';

type ShiftStatsCardProps = {
  chartData: {
    status: string;
    value: number;
    percentage: string;
    color: string;
  }[];
  className?: string;
  totalShifts: number;
  chartTitle: string;
  selectedDate: string;
  defaultView?: 'chart' | 'table';
  isLoading?: boolean;
};

export const ShiftStatsCard = ({
  chartData,
  className,
  totalShifts,
  chartTitle,
  selectedDate,
  defaultView = 'chart',
  isLoading = false,
}: ShiftStatsCardProps) => {
  const [currentView, setCurrentView] = useState(defaultView);

  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) {
      setCurrentView('table');
    } else {
      setCurrentView('chart');
    }
  }, [defaultView, isMobile]);

  const handleToggleView = (isChecked: boolean) => {
    setCurrentView(isChecked ? 'table' : 'chart');
  };

  const renderContent = () => {
    if (isLoading) {
      return <ShiftStatsChartSkeleton />;
    }

    if (chartData.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="text-muted-foreground mb-2">
            <ChartColumnBig strokeWidth={1.5} className="size-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-foreground mb-2">
            No shifts found
          </h3>
          <p className="text-sm text-muted-foreground max-w-sm">
            No shifts were scheduled for the selected date. Try selecting a
            different date.
          </p>
        </div>
      );
    }

    if (currentView === 'chart') {
      return <ShiftStatsChartContent chartData={chartData} />;
    }

    return <ShiftStatsTableContent chartData={chartData} />;
  };

  return (
    <Card
      className={cn(
        'mt-4 shadow-none border-border rounded-sm max-w-xl',
        className,
        {
          'max-w-2xl': chartData.length > 5,
          'max-w-3xl': chartData.length >= 9,
        },
      )}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            {isLoading ? (
              <>
                <Skeleton className="h-6 w-48 mb-2" />
                <Skeleton className="h-4 w-32" />
              </>
            ) : (
              <>
                <CardTitle>{chartTitle}</CardTitle>
                <CardDescription className="text-[1rem] text-foreground mt-1">
                  Total shifts:{' '}
                  <span className="font-semibold">{totalShifts}</span>
                </CardDescription>
              </>
            )}
          </div>

          {!isLoading && chartData.length > 0 && (
            <div className="items-center gap-2 hidden md:flex">
              <BarChart
                className={cn(
                  'size-4 transition-colors text-muted-foreground',
                  {
                    'text-primary': currentView === 'chart',
                  },
                )}
              />
              <Switch
                checked={currentView === 'table'}
                onCheckedChange={handleToggleView}
                aria-label="Toggle between chart and table view"
                className="mx-1"
              />
              <Table
                className={cn(
                  'size-4 transition-colors text-muted-foreground',
                  {
                    'text-primary': currentView === 'table',
                  },
                )}
              />
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent>{renderContent()}</CardContent>

      <CardFooter className="flex-col items-start gap-2 text-sm">
        {isLoading ? (
          <Skeleton className="h-4 w-48" />
        ) : (
          <p className="leading-none font-lexend">
            Showing total stats for <span>{selectedDate}</span>
          </p>
        )}
      </CardFooter>
    </Card>
  );
};
