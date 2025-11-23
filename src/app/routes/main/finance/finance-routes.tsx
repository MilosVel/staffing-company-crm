import { Navigate, Route, Routes } from 'react-router';

import { AccountingRoute } from '@/app/routes/main/finance/accounting';
import { ContentLayout } from '@/components/layouts/content-layout';
import { FinanceNavigation } from '@/features/finance/navigation/finance-navigation';

export function FinanceRoutes() {
  return (
    <ContentLayout routeTitle="Finance">
      <FinanceNavigation />
      <Routes>
        <Route path="accounting" element={<AccountingRoute />} />

        <Route path="/*" element={<Navigate replace to={`../accounting`} />} />
      </Routes>
    </ContentLayout>
  );
}
