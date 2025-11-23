import { AlertTriangle } from 'lucide-react';

import { cn } from '@/utils/theme';

type WarningAlertProps = {
  content: React.ReactNode;
  className?: string;
};

export function WarningAlert({ content, className }: WarningAlertProps) {
  return (
    <div
      className={cn(
        'mt-2 flex items-center gap-x-3 rounded-md bg-yellow-50 p-3 border border-yellow-200',
        className,
      )}
    >
      <div>
        <AlertTriangle className="size-6 text-yellow-600" strokeWidth={1.5} />
      </div>
      <div className="space-y-2 text-yellow-800 font-lexend leading-4.5">
        {content}
      </div>
    </div>
  );
}
