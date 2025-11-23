import { Route, Routes } from 'react-router';

import { CompanyRoute } from '@/app/routes/main/company/company';
import { OutletDetailsRoutes } from '@/app/routes/main/company/details/outlet-details-routes';
import { WithGoogleProvider } from '@/components/hoc/with-google-provider';

export function CompanyRoutes() {
  return (
    <WithGoogleProvider>
      <Routes>
        <Route path="/" element={<CompanyRoute />} />

        <Route path="details/:outletId/*" element={<OutletDetailsRoutes />} />
      </Routes>
    </WithGoogleProvider>
  );
}
