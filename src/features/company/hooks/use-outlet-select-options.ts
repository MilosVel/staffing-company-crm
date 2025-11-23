import { useMemo } from 'react';

import { useGetOutletBusinessTypes } from '@/features/company/api/queries/outlet/use-get-outlet-business-types';
import { useGetOutletStatus } from '@/features/company/api/queries/outlet/use-get-outlet-status';
import {
  convertUppercaseToCapitalize,
  createSelectOption,
} from '@/utils/common';

export function useOutletSelectOptions() {
  const { data: businessTypesList } = useGetOutletBusinessTypes();
  const { data: outletStatusList } = useGetOutletStatus();

  const businessType = useMemo(() => {
    return createSelectOption(businessTypesList, (type) => ({
      label: type.name,
      value: String(type.value),
    }));
  }, [businessTypesList]);

  const outletStatus = useMemo(() => {
    return createSelectOption(outletStatusList, (status) => ({
      label: convertUppercaseToCapitalize(status.name),
      value: String(status.value),
    }));
  }, [outletStatusList]);

  return {
    businessType,
    outletStatus,
  };
}
