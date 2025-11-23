import { PencilIcon } from 'lucide-react';
import { memo } from 'react';

import { formatISOString } from '@/utils/format-date';

type ShiftClockTimeDisplayProps = {
  label: string;
  time: string | null;
  timezone: string;
  isEditable: boolean;
  onEdit: VoidFunction;
};

export const ShiftClockTimeDisplay = memo(
  ({
    label,
    time,
    timezone,
    isEditable,
    onEdit,
  }: ShiftClockTimeDisplayProps) => {
    const formattedTime = time
      ? formatISOString({
          date: time,
          formatOption: 'MM/dd/yyyy h:mm:ss a',
          timezone,
        })
      : `Not clocked ${label.toLowerCase().replace('clock ', '')}`;

    const content = (
      <div>
        <span className="text-muted-foreground">{label}:</span>
        <span className="ml-2 text-foreground">{formattedTime}</span>
      </div>
    );

    if (isEditable) {
      return (
        <button
          onClick={onEdit}
          className="cursor-pointer w-fit text-left flex items-center gap-x-2 hover:text-primary transition-colors"
        >
          {content}
          <PencilIcon strokeWidth={1.5} className="size-4" />
        </button>
      );
    }

    return (
      <div className="w-fit text-left flex items-center gap-x-2">{content}</div>
    );
  },
);

ShiftClockTimeDisplay.displayName = 'ShiftClockTimeDisplay';
