import { useMemo } from 'react';

import type { IPosition } from '@/api/crm/dto/base-dto';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useGetMemberOutletPositionsSelectOptions(
  memberOutletPositions: IPosition[] = [],
) {
  const memberOutletPositionsSelectOptions = useMemo(() => {
    return createSelectOption(
      memberOutletPositions,
      (memberOutletPosition) => ({
        label: convertUppercaseToCapitalize(memberOutletPosition?.name),
        value: String(memberOutletPosition?.id),
      }),
    );
  }, [memberOutletPositions]);

  return {
    memberOutletPositionsSelectOptions,
  };
}
