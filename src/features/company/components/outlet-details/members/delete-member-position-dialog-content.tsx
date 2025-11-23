import type { IOutletMemberPosition } from '@/api/crm/dto/outlet-dto';
import { Button } from '@/components/ui/button';

type DeleteMemberPositionDialogContentProps = {
  selectedPosition: IOutletMemberPosition | null;
  onCancel: VoidFunction;
  onConfirm: VoidFunction;
  isLoading: boolean;
};

export function DeleteMemberPositionDialogContent({
  selectedPosition,
  onCancel,
  onConfirm,
  isLoading,
}: DeleteMemberPositionDialogContentProps) {
  return (
    <div className="space-y-4">
      <p>
        Are you sure you want to remove the{' '}
        <span className="font-semibold">
          {selectedPosition?.member_position?.position.name}
        </span>{' '}
        position from this member?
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
          variant="destructive"
          onClick={onConfirm}
        >
          Remove Position
        </Button>
      </div>
    </div>
  );
}
