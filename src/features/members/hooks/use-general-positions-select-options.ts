import { useMemo } from 'react';

import { useGetGeneralPositionList } from '@/shared/api/queries';
import type { GlobalFilters } from '@/types';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export const GENERAL_POSITIONS_INITIAL_FILTERS: GlobalFilters = {
  page_size: 50,
  page: 1,
};

export function useGeneralPositionsSelectOptions() {
  const { data: positionsListResponse } = useGetGeneralPositionList({
    filters: GENERAL_POSITIONS_INITIAL_FILTERS,
  });

  const positions = useMemo(() => {
    return createSelectOption(
      positionsListResponse?.positions ?? [],
      (position) => ({
        label: convertUppercaseToCapitalize(position?.name),
        value: String(position?.id),
      }),
    );
  }, [positionsListResponse?.positions]);

  return {
    positions,
  };
}
