import { ErrorAlert } from '@/components/ui/alert/error-alert';
import { InfoAlert } from '@/components/ui/alert/info-alert';

export function PositionGroupInfo({
  isPositionGroupVisible,
}: {
  isPositionGroupVisible: boolean;
}) {
  return (
    <>
      {isPositionGroupVisible ? (
        <InfoAlert
          content={`Use this tab to assign positions to members directly, especially when adding multiple members to the same role at once`}
          className="w-fit"
        />
      ) : (
        <>
          <ErrorAlert
            content={`You can't assign members or positions until at least one position is linked to this outlet. Go to the Positions tab to set this up.`}
            className="w-fit"
          />
          <p className="font-semibold mb-4 text-center">
            No outlet position groups
          </p>
        </>
      )}
    </>
  );
}
