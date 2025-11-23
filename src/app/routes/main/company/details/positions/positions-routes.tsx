import { Navigate, Route, Routes } from 'react-router';

import { AllPositionsRoute } from '@/app/routes/main/company/details/positions/all-positions';
import { CustomPositionsRoute } from '@/app/routes/main/company/details/positions/custom-positions';
import { ContentLayout } from '@/components/layouts/content-layout';
import { OutletPositionNavigation } from '@/features/company/components/outlet-details/navigation/outlet-positions-navigation';
import { DeleteOutletPositionModal } from '@/features/company/components/update-outlet/delete-outlet-position-modal';
import { OutletPositionManagementModal } from '@/features/company/components/update-outlet/outlet-position-management-modal';

export function PositionsRoute() {
  return (
    <ContentLayout>
      <p className="font-semibold mb-4">Positions management</p>

      <div className="bg-popover dark:bg-sidebar-background/15 rounded-md pb-5 flex flex-col gap-y-4">
        <OutletPositionNavigation />

        <Routes>
          <Route
            path="outlet-assigned-positions"
            element={<CustomPositionsRoute />}
          />
          <Route path="available-positions" element={<AllPositionsRoute />} />

          <Route
            path="/*"
            element={<Navigate replace to="../outlet-assigned-positions" />}
          />
        </Routes>
      </div>

      <OutletPositionManagementModal />
      <DeleteOutletPositionModal />
    </ContentLayout>
  );
}
