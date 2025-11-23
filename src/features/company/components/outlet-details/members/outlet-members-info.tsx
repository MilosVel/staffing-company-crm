import { ErrorAlert } from '@/components/ui/alert/error-alert';
import { InfoAlert } from '@/components/ui/alert/info-alert';

export function OutletMembersInfo({
  isOutletPositionVisible,
}: {
  isOutletPositionVisible: boolean;
}) {
  return (
    <>
      {isOutletPositionVisible ? (
        <InfoAlert
          content={`Use this tab to assign an individual member to one or more positions simultaneously`}
          className="w-fit"
        />
      ) : (
        <ErrorAlert
          content={`You can't assign members or positions until at least one position is linked to this outlet. Go to the Positions tab to set this up.`}
          className="w-fit"
        />
      )}
    </>
  );
}
