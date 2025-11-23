import { useCallback, useMemo } from 'react';
import { useParams } from 'react-router';

import type { IMemberGroupItem } from '@/api/crm/dto/outlet-dto';
import { ContentLayout } from '@/components/layouts/content-layout';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { useAddMemberToPositionGroup } from '@/features/company/api/mutations/company/position-groups/use-add-member-to-position-group';
import { useGetOutletMemberPositionGroups } from '@/features/company/api/queries/outlet/use-get-outlet-member-position-groups';
import { useGetOutletPositions } from '@/features/company/api/queries/outlet/use-get-outlet-positions';
import { AddMemberToGroup } from '@/features/company/components/outlet-details/position-groups/add-member-to-group';
import { DeleteMemberFromGroup } from '@/features/company/components/outlet-details/position-groups/delete-member-from-group';
import { PositionGroupCard } from '@/features/company/components/outlet-details/position-groups/position-group-card';
import { PositionGroupInfo } from '@/features/company/components/outlet-details/position-groups/position-group-info';
import { PositionGroupsLoader } from '@/features/company/components/outlet-details/position-groups/position-groups-loader';
import { OUTLET_POSITIONS_INITIAL_FILTERS } from '@/features/company/config';
import { usePositionGroupMemberSelection } from '@/features/company/hooks';
import {
  transformPositionGroups,
  type IPositionGroup,
} from '@/features/company/utils';
import { useDisclosure } from '@/hooks';
import { isTruthyValue } from '@/utils/common';

export function OutletPositionGroupsRoute() {
  const { outletId } = useParams();

  const addMemberModalActions = useDisclosure();
  const deleteMemberModalActions = useDisclosure();

  const {
    selectedPosition,
    selectedMember,
    handleAddMemberIdToPositionGroup,
    handleSelectMember,
    handleSelectPosition,
  } = usePositionGroupMemberSelection();

  const {
    data: outletMemberPositionGroupsResponse,
    isLoading: isLoadingOutletMemberPositionGroups,
  } = useGetOutletMemberPositionGroups({ outletId: outletId ?? '' });

  const { isLoading: isLoadingPositions, data: allPositionsData } =
    useGetOutletPositions({
      outletId: outletId ?? '',
      filters: OUTLET_POSITIONS_INITIAL_FILTERS,
    });

  const { mutate, isPending } = useAddMemberToPositionGroup({
    onSuccess: (memberId) => {
      handleAddMemberIdToPositionGroup(memberId);
    },
  });

  const handleAddMember = useCallback(
    (memberId: number) => {
      mutate({
        member_id: memberId,
        outlet_id: Number(outletId),
        position_id: selectedPosition?.id as number,
      });
    },
    [mutate, outletId, selectedPosition?.id],
  );

  const handleOpenAddMemberModal = useCallback(
    (position: IPositionGroup) => {
      handleSelectPosition(position);
      addMemberModalActions.open();
    },
    [handleSelectPosition, addMemberModalActions],
  );

  const handleRemoveMember = useCallback(
    (position: IPositionGroup, member: IMemberGroupItem) => {
      handleSelectMember(position, member);
      deleteMemberModalActions.open();
    },
    [handleSelectMember, deleteMemberModalActions],
  );

  const transformedGroups = useMemo(() => {
    return transformPositionGroups(
      outletMemberPositionGroupsResponse ?? {},
      allPositionsData?.outlet_positions ?? [],
    );
  }, [outletMemberPositionGroupsResponse, allPositionsData]);

  const isLoading = isLoadingOutletMemberPositionGroups || isLoadingPositions;
  const isPositionGroupVisible = isTruthyValue(transformedGroups);

  return (
    <ContentLayout>
      <p className="font-semibold mb-4">Position Groups Management</p>
      {isLoading ? (
        <PositionGroupsLoader />
      ) : (
        <div className="mt-6 space-y-6">
          <PositionGroupInfo isPositionGroupVisible={isPositionGroupVisible} />

          {Object.values(transformedGroups).map((position) => (
            <PositionGroupCard
              key={position.id}
              position={position}
              onAddMember={handleOpenAddMemberModal}
              onRemoveMember={handleRemoveMember}
            />
          ))}
        </div>
      )}

      <CommonDialog
        title={`Add member to ${selectedPosition?.name} group`}
        isOpen={addMemberModalActions.isOpen}
        onOpenChange={addMemberModalActions.toggle}
        className="max-w-lg"
        withCloseButton
        content={
          <AddMemberToGroup
            selectedPositionMemberIds={selectedPosition?.memberIds ?? []}
            onAddMember={handleAddMember}
            isAddingMemberToGroup={isPending}
            selectedPositionId={selectedPosition?.id as number}
          />
        }
      />

      <DeleteMemberFromGroup
        memberId={selectedMember.id as number}
        memberName={selectedMember.name}
        groupName={selectedMember.groupName}
        groupId={selectedMember.groupId as number}
        handleCloseModal={deleteMemberModalActions.toggle}
        isModalOpen={deleteMemberModalActions.isOpen}
      />
    </ContentLayout>
  );
}
