import { useMemo } from 'react';

import { useGetCompanyList } from '@/features/company/api/queries/company/use-get-companies';
import { createSelectOption } from '@/utils/common';

export function useCompanySelectOptions() {
  const { data: companyList } = useGetCompanyList();

  const companyListOptions = useMemo(() => {
    return createSelectOption(companyList, (company) => ({
      label: company.name,
      value: String(company.id),
      data: {
        image: company.logo_url,
      },
    }));
  }, [companyList]);

  return {
    companyListOptions,
  };
}
