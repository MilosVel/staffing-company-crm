import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';

import type { IAgentOutletAccount } from '@/api/agent/dto/agent-dto';
import { appRoutes } from '@/app/config/app-routes';
import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Button } from '@/components/ui/button';
import { AppLoader } from '@/components/ui/spinner/app-loader';
import { useGetOutletDetails } from '@/features/company/api/queries/outlet/use-get-outlet-details';
import { formatOutletAddress } from '@/features/company/utils';
import { useGetShiftDetails } from '@/features/shifts/api/queries';
import { ApplyBreakDialog } from '@/features/shifts/shift-details/components/dialogs/apply-break-dialog';
import { AssignMemberDialog } from '@/features/shifts/shift-details/components/dialogs/assign-member-dialog';
import { CancelShiftDialog } from '@/features/shifts/shift-details/components/dialogs/cancel-shift-dialog';
import { ChangeShiftTypeDialog } from '@/features/shifts/shift-details/components/dialogs/change-shift-type-dialog';
import { DeleteShiftDialog } from '@/features/shifts/shift-details/components/dialogs/delete-shift-dialog';
import { MarkShiftAsCompletedDialog } from '@/features/shifts/shift-details/components/dialogs/mark-shift-as-completed-dialog';
import { RemoveBreakDialog } from '@/features/shifts/shift-details/components/dialogs/remove-break-dialog';
import { UnassignMemberDialog } from '@/features/shifts/shift-details/components/dialogs/unassign-member-dialog';
import { UpdateClockInTimeDialog } from '@/features/shifts/shift-details/components/dialogs/update-clock-in-time-modal';
import { UpdateClockOutTimeDialog } from '@/features/shifts/shift-details/components/dialogs/update-clock-out-time-modal';
import { ShiftAssignmentSection } from '@/features/shifts/shift-details/components/shift-assignment-section';
import { ShiftContactsSection } from '@/features/shifts/shift-details/components/shift-contacts-section';
import { ShiftHeader } from '@/features/shifts/shift-details/components/shift-header';
import { ShiftLocationSection } from '@/features/shifts/shift-details/components/shift-location-section';
import { ShiftRequirementsSection } from '@/features/shifts/shift-details/components/shift-requirements-section';
import { ShiftSettingsSection } from '@/features/shifts/shift-details/components/shift-settings-section';
import { useDisclosure, useGeocoder, useSessionStorage } from '@/hooks';
import { SESSION_STORAGE_KEYS } from '@/shared/constants';
import { usePermissionsData } from '@/store';

export function ShiftDetailsRoute() {
  const { permissions } = usePermissionsData();

  const { shiftId } = useParams<{ shiftId: string }>();

  const navigate = useNavigate();

  const [selectedOutlet, setSelectedOutlet] = useSessionStorage<
    Partial<IAgentOutletAccount | null>
  >(SESSION_STORAGE_KEYS.SHIFTS_SELECTED_OUTLET, null);

  const cancelDialogActions = useDisclosure();
  const deleteDialogActions = useDisclosure();
  const changeTypeDialogActions = useDisclosure();
  const assignMemberDialogActions = useDisclosure();
  const unassignMemberDialogActions = useDisclosure();
  const markShiftAsCompletedActions = useDisclosure();
  const updateClockInTimeDialogActions = useDisclosure();
  const updateClockOutTimeDialogActions = useDisclosure();
  const applyBreakDialogActions = useDisclosure();
  const removeBreakDialogActions = useDisclosure();

  const { data: shiftDetails, isLoading } = useGetShiftDetails({
    shiftId: shiftId as string,
  });

  const { data: outletDetails } = useGetOutletDetails({
    outletId: String(shiftDetails?.outlet?.id || ''),
    isEnabled: !selectedOutlet?.id,
  });

  const { geocodingResult } = useGeocoder({
    address: formatOutletAddress({
      city: shiftDetails?.address.city || '',
      country: shiftDetails?.address.country || '',
      state: shiftDetails?.address.state || '',
      street: shiftDetails?.address.street || '',
      street_number: shiftDetails?.address.street_number || '',
      zip: shiftDetails?.address.zip || '',
    }),
  });

  useEffect(() => {
    if (selectedOutlet?.id) return;

    if (outletDetails?.id) {
      setSelectedOutlet(outletDetails);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outletDetails?.id, selectedOutlet?.id]);

  const handleGoToShiftsList = () => navigate(appRoutes.main.shifts.list);

  if (isLoading) {
    return <AppLoader />;
  }

  if (!shiftDetails?.id) {
    return (
      <ContentLayout>
        <Button
          className="w-fit"
          variant="outline"
          onClick={handleGoToShiftsList}
        >
          Go back
        </Button>
        <p className="mt-4">Shift details could not be loaded.</p>
      </ContentLayout>
    );
  }

  return (
    <ContentLayout>
      <div className="min-h-screen bg-background">
        <ShiftHeader
          status={shiftDetails.status}
          onGoBack={handleGoToShiftsList}
          onChangeType={changeTypeDialogActions.open}
          onCancelShift={cancelDialogActions.open}
          onDeleteShift={deleteDialogActions.open}
          onMarkShiftAsCompleted={markShiftAsCompletedActions.open}
        />

        <div className="py-6">
          <div className="space-y-6">
            <ShiftSettingsSection shiftDetails={shiftDetails} />

            <WithContentPolicyGuard
              isPolicyValid={
                permissions?.shift?.assign_member?.write ||
                permissions?.shift?.unassign_member?.write
              }
            >
              <ShiftAssignmentSection
                shiftDetails={shiftDetails}
                onAssignMember={assignMemberDialogActions.open}
                onUnassignMember={unassignMemberDialogActions.open}
                onUpdateClockInTime={updateClockInTimeDialogActions.open}
                onUpdateClockOutTime={updateClockOutTimeDialogActions.open}
                onApplyBreak={applyBreakDialogActions.open}
                onRemoveBreak={removeBreakDialogActions.open}
              />
            </WithContentPolicyGuard>

            <ShiftLocationSection
              shiftDetails={shiftDetails}
              geocodingResult={geocodingResult}
            />

            <ShiftRequirementsSection shiftDetails={shiftDetails} />
            <ShiftContactsSection shiftDetails={shiftDetails} />
          </div>
        </div>
      </div>

      <ApplyBreakDialog
        isOpen={applyBreakDialogActions.isOpen}
        onOpenChange={applyBreakDialogActions.toggle}
        shiftDetails={shiftDetails}
        outletId={shiftDetails.outlet.id}
      />

      <RemoveBreakDialog
        isOpen={removeBreakDialogActions.isOpen}
        onOpenChange={removeBreakDialogActions.toggle}
        shiftId={shiftId as string}
        outletId={shiftDetails.outlet.id}
      />
      <MarkShiftAsCompletedDialog
        isOpen={markShiftAsCompletedActions.isOpen}
        onOpenChange={markShiftAsCompletedActions.toggle}
        shiftDetails={shiftDetails}
        outletId={shiftDetails.outlet.id}
      />
      <CancelShiftDialog
        isOpen={cancelDialogActions.isOpen}
        onOpenChange={cancelDialogActions.toggle}
        shiftId={shiftId as string}
        outletId={shiftDetails.outlet.id}
      />

      <DeleteShiftDialog
        isOpen={deleteDialogActions.isOpen}
        onOpenChange={deleteDialogActions.toggle}
        shiftId={shiftId as string}
        outletId={shiftDetails.outlet.id}
      />

      <ChangeShiftTypeDialog
        isOpen={changeTypeDialogActions.isOpen}
        onOpenChange={changeTypeDialogActions.toggle}
        shiftId={shiftId as string}
        outletId={shiftDetails.outlet.id}
        currentType={shiftDetails.type}
      />

      <AssignMemberDialog
        isOpen={assignMemberDialogActions.isOpen}
        onOpenChange={assignMemberDialogActions.toggle}
        shiftDetails={shiftDetails}
        outletId={shiftDetails.outlet.id}
        positionId={shiftDetails.position.position_id}
      />

      <UnassignMemberDialog
        isOpen={unassignMemberDialogActions.isOpen}
        onOpenChange={unassignMemberDialogActions.toggle}
        shiftId={shiftId as string}
        memberId={shiftDetails?.member?.id}
        memberName={`${shiftDetails?.member?.first_name} ${shiftDetails?.member?.middle_name || ''}  ${shiftDetails?.member?.last_name}`}
      />

      <UpdateClockInTimeDialog
        isOpen={updateClockInTimeDialogActions.isOpen}
        onOpenChange={updateClockInTimeDialogActions.toggle}
        shiftDetails={shiftDetails}
      />

      <UpdateClockOutTimeDialog
        isOpen={updateClockOutTimeDialogActions.isOpen}
        onOpenChange={updateClockOutTimeDialogActions.toggle}
        shiftDetails={shiftDetails}
      />
    </ContentLayout>
  );
}
