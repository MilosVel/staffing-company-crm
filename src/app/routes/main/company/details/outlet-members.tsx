import { useParams } from 'react-router';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { AddCandidateMembersDialogContent } from '@/features/company/components/outlet-details/members/add-candidate-members-dialog-content';
import { AddMemberPositionDialogContent } from '@/features/company/components/outlet-details/members/add-member-position-dialog-content';
import { DeleteMemberPositionDialogContent } from '@/features/company/components/outlet-details/members/delete-member-position-dialog-content';
import { OutletAssignedMembersFilters } from '@/features/company/components/outlet-details/members/outlet-assigned-members-filters';
import { OutletAssignedMembersTable } from '@/features/company/components/outlet-details/members/outlet-assigned-members-table';
import { OutletMembersInfo } from '@/features/company/components/outlet-details/members/outlet-members-info';
import {
  useOutletAssignedMemberActions,
  useOutletAssignedMembersData,
  useOutletCandidateMemberActions,
} from '@/features/company/hooks';
import { usePermissionsData } from '@/store';

export function OutletMembersRoute() {
  const { outletId } = useParams();
  const { permissions } = usePermissionsData();

  const {
    selectedCandidateMembers,
    handleSelectCandidateMembers,
    addCandidateMemberModalActions,
    handleOpenAddCandidateMemberModal,
    handleSubmitCandidateMembers,
    isAssigningMembersPositionToOutlet,
  } = useOutletCandidateMemberActions({ outletId: outletId as string });

  const {
    selectedAssignedMember,
    addPositionModalActions,
    deletePositionModalActions,
    isRemovingPosition,
    isAddingPosition,
    handleRemoveAssignedMemberPositionFromOutlet,
    handleAddAssignedMemberPositionToOutlet,
    handleToggleOutletAssignedMemberPosition,
  } = useOutletAssignedMemberActions({ outletId: outletId as string });

  const {
    onFilterChange,
    onFilterRemove,
    filterForm,
    pagination,
    onPaginationChange,
    onSearchSubmit,
    outletAssignedMembersData,
    outletPositions,
    isLoading,
    isSearchDirty,
    onSearchClear,
  } = useOutletAssignedMembersData({
    outletId: outletId as string,
  });

  return (
    <ContentLayout>
      <p className="font-semibold mb-4">Members Management</p>

      {isLoading ? (
        <div>
          <Skeleton className="h-10 w-2/3" />
        </div>
      ) : (
        <OutletMembersInfo
          isOutletPositionVisible={
            !!outletAssignedMembersData?.member_outlet_positions?.length
          }
        />
      )}

      <OutletAssignedMembersFilters
        filterForm={filterForm}
        isSearchDirty={isSearchDirty}
        onFilterChange={onFilterChange}
        onFilterRemove={onFilterRemove}
        onSearchSubmit={onSearchSubmit}
        onSearchClear={onSearchClear}
        onAddMemberClick={handleOpenAddCandidateMemberModal}
        positionOptions={outletPositions}
      />

      <OutletAssignedMembersTable
        isLoading={isLoading}
        data={outletAssignedMembersData}
        pagination={pagination}
        onPaginationChange={onPaginationChange}
        handleToggleOutletMemberPosition={
          handleToggleOutletAssignedMemberPosition
        }
        handleOpenAddMemberModal={handleOpenAddCandidateMemberModal}
        isSearchDirty={isSearchDirty}
      />

      <CommonDialog
        title="Add Members"
        isOpen={addCandidateMemberModalActions.isOpen}
        onOpenChange={addCandidateMemberModalActions.toggle}
        className="max-w-3xl"
        content={
          <AddCandidateMembersDialogContent
            selectedCandidateMembers={selectedCandidateMembers}
            onPositionClick={handleSelectCandidateMembers}
            outletPositions={outletPositions}
            onCancel={addCandidateMemberModalActions.close}
            onSave={handleSubmitCandidateMembers}
            isLoading={isAssigningMembersPositionToOutlet}
          />
        }
      />

      <WithContentPolicyGuard
        isPolicyValid={
          permissions?.client_member?.outlet_position_assignment?.delete
        }
      >
        <CommonDialog
          title="Delete Member Position"
          isOpen={deletePositionModalActions.isOpen}
          onOpenChange={deletePositionModalActions.toggle}
          content={
            <DeleteMemberPositionDialogContent
              selectedPosition={selectedAssignedMember.position}
              onCancel={deletePositionModalActions.close}
              onConfirm={handleRemoveAssignedMemberPositionFromOutlet}
              isLoading={isRemovingPosition}
            />
          }
        />
      </WithContentPolicyGuard>

      <WithContentPolicyGuard
        isPolicyValid={
          permissions?.client_member?.outlet_position_assignment?.write
        }
      >
        <CommonDialog
          title="Add Member Position"
          isOpen={addPositionModalActions.isOpen}
          onOpenChange={addPositionModalActions.toggle}
          content={
            <AddMemberPositionDialogContent
              selectedPosition={selectedAssignedMember.position}
              onCancel={addPositionModalActions.close}
              onConfirm={handleAddAssignedMemberPositionToOutlet}
              isLoading={isAddingPosition}
            />
          }
        />
      </WithContentPolicyGuard>
    </ContentLayout>
  );
}
