import { useMemo } from 'react';

import { useGetReasonsForBlocking } from '@/features/members/api/queries/profile/use-get-reson-for-blocking';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useSelectOptionsForBlockingMember() {
  const { data: reasonsForBlocking } = useGetReasonsForBlocking();

  const optionsForBlockingMember = useMemo(() => {
    return createSelectOption(reasonsForBlocking, (reason) => ({
      label: convertUppercaseToCapitalize(reason.name),
      value: String(reason.id),
    }));
  }, [reasonsForBlocking]);

  return {
    optionsForBlockingMember,
  };
}
