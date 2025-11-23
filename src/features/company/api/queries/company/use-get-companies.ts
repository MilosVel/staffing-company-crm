import { useQuery } from '@tanstack/react-query';

import { companyApi } from '@/api/crm/company-api';
import { companyKeys } from '@/features/company/api/queries/query-keys';

function getCompanyList() {
  return companyApi.getCompanyList();
}

export function useGetCompanyList() {
  return useQuery({
    queryKey: companyKeys.base,
    queryFn: getCompanyList,
  });
}
