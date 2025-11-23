import { Route, Routes } from 'react-router';

import { ShiftDetailsRoute } from '@/app/routes/main/shifts/details/shift-details';
import { ShiftsRoute } from '@/app/routes/main/shifts/shifts';
import { WithGoogleProvider } from '@/components/hoc/with-google-provider';

export function ShiftsRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ShiftsRoute />} />

      <Route
        path="details/:shiftId"
        element={
          <WithGoogleProvider>
            <ShiftDetailsRoute />
          </WithGoogleProvider>
        }
      />
    </Routes>
  );
}
