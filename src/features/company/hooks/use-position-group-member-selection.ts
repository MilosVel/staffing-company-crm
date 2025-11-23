import { useState } from 'react';

import type { IMemberGroupItem } from '@/api/crm/dto/outlet-dto';
import type { IPositionGroup } from '@/features/company/utils';

type SelectedPosition = {
  id: number;
  name: string;
  memberIds: number[];
};

type SelectedMember = {
  id: null | number;
  name: string;
  groupName: string;
  groupId: null | number;
};

export const usePositionGroupMemberSelection = () => {
  const [selectedPosition, setSelectedPosition] =
    useState<SelectedPosition | null>(null);
  const [selectedMember, setSelectedMember] = useState<SelectedMember>({
    id: null,
    name: '',
    groupId: null,
    groupName: '',
  });

  const handleSelectPosition = (position: IPositionGroup) => {
    setSelectedPosition({
      ...position,
      memberIds: position.members.map((member) => member.id),
    });
  };

  const handleAddMemberIdToPositionGroup = (memberId: number) => {
    setSelectedPosition((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        memberIds: [...prev.memberIds, memberId],
      };
    });
  };

  const handleSelectMember = (
    position: IPositionGroup,
    member: IMemberGroupItem,
  ) => {
    setSelectedMember({
      id: member.id,
      name: `${member.first_name} ${member.middle_name || ''} ${member.last_name}`,
      groupName: position.name,
      groupId: position.id,
    });
  };

  return {
    selectedPosition,
    selectedMember,
    handleAddMemberIdToPositionGroup,
    handleSelectMember,
    handleSelectPosition,
  };
};
