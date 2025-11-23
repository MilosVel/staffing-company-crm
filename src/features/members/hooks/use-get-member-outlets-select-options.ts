import { useMemo } from 'react';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useGetMemberOutletsSelectOptions(memberOutlets: IOutlet[]) {
  const memberOutletsSelectOptions = useMemo(() => {
    return createSelectOption(memberOutlets, (memberOutlet) => ({
      label: convertUppercaseToCapitalize(memberOutlet?.name),
      value: String(memberOutlet?.id),
    }));
  }, [memberOutlets]);

  return {
    memberOutletsSelectOptions,
  };
}
