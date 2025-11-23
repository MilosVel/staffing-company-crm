import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { outletApi } from '@/api/crm/outlet-api';
import { outletKeys } from '@/features/company/api/queries/query-keys';
import type { GlobalFilters } from '@/types';

function getOutletPositions(outletId: string, filters: GlobalFilters) {
  return outletApi.getOutletPositions(+outletId, filters);
}

export function useGetOutletPositions({
  outletId,
  filters,
}: {
  outletId: string;
  filters: GlobalFilters;
}) {
  const { data, ...rest } = useQuery({
    queryKey: outletKeys.outletPositions(outletId, JSON.stringify(filters)),
    queryFn: () => getOutletPositions(outletId, filters),
    enabled: !!outletId,
  });

  const positionIds = useMemo(() => {
    return new Set(
      data?.outlet_positions?.map((position) => position.position_id) || [],
    );
  }, [data]);

  return {
    data,
    ...rest,
    positionIds,
  };
}
