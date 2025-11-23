import { Button } from '@/components/ui/button';
import { OutletCandidateMembers } from '@/features/company/components/outlet-details/members/outlet-candidate-members';
import type { CandidateMembers } from '@/features/company/components/outlet-details/members/outlet-members-config';
import type { SelectOption } from '@/types';

type AddCandidateMembersDialogContentProps = {
  selectedCandidateMembers: CandidateMembers[];
  onPositionClick: (memberId: number, positionId: number) => void;
  outletPositions: SelectOption[];
  onCancel: VoidFunction;
  onSave: VoidFunction;
  isLoading: boolean;
};

export function AddCandidateMembersDialogContent({
  selectedCandidateMembers,
  onPositionClick,
  outletPositions,
  onCancel,
  onSave,
  isLoading,
}: AddCandidateMembersDialogContentProps) {
  return (
    <div className="space-y-4">
      <OutletCandidateMembers
        selectedCandidateMembers={selectedCandidateMembers}
        onPositionClick={onPositionClick}
        outletPositions={outletPositions}
      />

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
          disabled={isLoading || selectedCandidateMembers.length === 0}
          type="button"
          onClick={onSave}
        >
          Save
        </Button>
      </div>
    </div>
  );
}
