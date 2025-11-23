import { Button } from '@/components/ui/button';

type FormActionsSectionProps = {
  isFormButtonsDisabled: boolean;
  isFetching: boolean;
  handleCloseCreateOutletModal: VoidFunction;
};

export const FormActionsSection = ({
  isFormButtonsDisabled,
  isFetching,
  handleCloseCreateOutletModal,
}: FormActionsSectionProps) => {
  return (
    <div className="flex gap-x-4 justify-end">
      <Button
        variant="outline"
        disabled={isFormButtonsDisabled}
        type="button"
        onClick={handleCloseCreateOutletModal}
      >
        Cancel
      </Button>
      <Button
        isLoading={isFormButtonsDisabled || isFetching}
        disabled={isFormButtonsDisabled || isFetching}
        type="submit"
      >
        Save
      </Button>
    </div>
  );
};
