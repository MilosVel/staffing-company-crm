import type { IOutletMemberPosition } from '@/api/crm/dto/outlet-dto';
import { Button } from '@/components/ui/button';

type AddMemberPositionDialogContentProps = {
  selectedPosition: IOutletMemberPosition | null;
  onCancel: VoidFunction;
  onConfirm: VoidFunction;
  isLoading: boolean;
};

export function AddMemberPositionDialogContent({
  selectedPosition,
  onCancel,
  onConfirm,
  isLoading,
}: AddMemberPositionDialogContentProps) {
  return (
    <div className="space-y-4">
      <p>
        Are you sure you want to add the{' '}
        <span className="font-semibold">
          {selectedPosition?.member_position?.position.name}
        </span>{' '}
        position to this member in this outlet?
      </p>

      <div className="flex gap-x-4 justify-end">
        <Button
          variant="outline"
          disabled={isLoading}
          type="button"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          isLoading={isLoading}
          disabled={isLoading}
          type="button"
          onClick={onConfirm}
        >
          Add Position
        </Button>
      </div>
    </div>
  );
}
