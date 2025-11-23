import { useCallback, useState } from 'react';

import { useAssignMembersPositionToOutlet } from '@/features/company/api/mutations/outlet/use-assign-members-position-to-outlet';
import type { CandidateMembers } from '@/features/company/components/outlet-details/members/outlet-members-config';
import { useDisclosure } from '@/hooks';

export function useOutletCandidateMemberActions({
  outletId,
}: {
  outletId: string;
}) {
  const [selectedCandidateMembers, setCandidateMembers] = useState<
    CandidateMembers[]
  >([]);

  const addCandidateMemberModalActions = useDisclosure();

  const { mutate, isPending: isAssigningMembersPositionToOutlet } =
    useAssignMembersPositionToOutlet({
      onSuccess: addCandidateMemberModalActions.close,
    });

  const handleSelectCandidateMembers = useCallback(
    (memberId: number, positionId: number) => {
      setCandidateMembers((prevSelections) => {
        const existingSelectionIndex = prevSelections.findIndex(
          (sel) => sel.memberId === memberId && sel.positionId === positionId,
        );

        if (existingSelectionIndex !== -1) {
          const newSelections = [...prevSelections];
          newSelections.splice(existingSelectionIndex, 1);
          return newSelections;
        } else {
          return [...prevSelections, { memberId, positionId }];
        }
      });
    },
    [],
  );

  const clearSelectedMembers = useCallback(() => {
    setCandidateMembers([]);
  }, []);

  const buildCandidateMembersPayload = useCallback(() => {
    return selectedCandidateMembers.reduce(
      (acc, { memberId, positionId }) => {
        const existingMember = acc.find(
          (member) => member.member_id === memberId,
        );

        if (existingMember) {
          existingMember.position_ids.push(positionId);
        } else {
          acc.push({
            member_id: memberId,
            position_ids: [positionId],
          });
        }

        return acc;
      },
      [] as Array<{ member_id: number; position_ids: number[] }>,
    );
  }, [selectedCandidateMembers]);

  const handleOpenAddCandidateMemberModal = useCallback(() => {
    clearSelectedMembers();
    addCandidateMemberModalActions.open();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmitCandidateMembers = useCallback(() => {
    const payload = buildCandidateMembersPayload();

    mutate({
      outletId: +outletId,
      payload: {
        member_positions_list: payload,
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buildCandidateMembersPayload]);

  return {
    selectedCandidateMembers,
    handleSelectCandidateMembers,
    buildCandidateMembersPayload,
    addCandidateMemberModalActions,
    handleOpenAddCandidateMemberModal,
    handleSubmitCandidateMembers,
    isAssigningMembersPositionToOutlet,
  };
}
