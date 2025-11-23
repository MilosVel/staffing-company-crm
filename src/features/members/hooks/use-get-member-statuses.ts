import { useMemo } from 'react';

import { useGetMemberStatuses } from '@/features/members/api/queries/use-get-member-status';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useGetMemberStatusSelectOptions() {
  const { data: memberStatuses = [], isLoading: isLoadingMemberStatuses } =
    useGetMemberStatuses();

  const statuses = useMemo(() => {
    return createSelectOption(memberStatuses, (status) => ({
      label: convertUppercaseToCapitalize(status?.name),
      value: status?.id,
    }));
  }, [memberStatuses]);

  return {
    statuses,
    isLoadingMemberStatuses,
  };
}
