import { Button } from '@/components/ui/button';

type ActionButtonsProps = {
  onClearDate: VoidFunction;
  isConfirmButtonDisabled: boolean;
  onSaveDate: VoidFunction;
  hideClearButton?: boolean;
};

export function ActionButtons({
  onClearDate,
  isConfirmButtonDisabled,
  onSaveDate,
  hideClearButton,
}: ActionButtonsProps) {
  return (
    <div className="flex items-center justify-end gap-3">
      {!hideClearButton && (
        <Button
          variant="ghost"
          className="h-7 w-16 border py-4 border-border text-foreground"
          onClick={onClearDate}
        >
          Clear
        </Button>
      )}

      <Button
        variant="ghost"
        className="h-7 w-16 border py-4 border-border text-foreground"
        disabled={isConfirmButtonDisabled}
        onClick={onSaveDate}
      >
        Save
      </Button>
    </div>
  );
}
