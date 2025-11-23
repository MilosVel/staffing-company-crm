import { MapPin, SquarePen } from 'lucide-react';

import { ErrorMessage } from '@/components/ui/form/error-message';
import { cn } from '@/utils/theme';

type LocationPlaceholderProps = {
  onPlaceholderClick: VoidFunction;
  selectedAddress: string;
  errorMessage: string;
  placeholder?: string;
  label?: string;
  className?: string;
};

export function LocationPlaceholder({
  onPlaceholderClick,
  selectedAddress,
  errorMessage,
  placeholder = 'Shift location',
  label = 'Add shift location',
  className,
}: LocationPlaceholderProps) {
  return (
    <div>
      <p className="mb-2">{label}</p>
      <div className="flex items-center gap-x-3">
        <button
          className={cn(
            'flex w-full items-center gap-x-2 rounded-sm border border-border p-3 hover:bg-secondary cursor-pointer',
            className,
          )}
          onClick={onPlaceholderClick}
          type="button"
        >
          <MapPin strokeWidth={1.5} className="size-5 text-muted-foreground" />
          <p className="text-muted-foreground">
            {selectedAddress || placeholder}
          </p>
        </button>
        {selectedAddress && (
          <div
            className="rounded-full border border-border bg-card p-2 hover:bg-secondary"
            role="button"
            onClick={onPlaceholderClick}
          >
            <SquarePen
              strokeWidth={1}
              className="size-5 cursor-pointer text-muted-foreground"
            />
          </div>
        )}
      </div>
      <ErrorMessage message={errorMessage} />
    </div>
  );
}
