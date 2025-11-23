import { Navigate, Route, Routes } from 'react-router';

import { GeneralPositionsRoute } from '@/app/routes/main/general-settings/general-positions';
import { RolesAndPermissionsRoute } from '@/app/routes/main/general-settings/roles-and-permissions';
import { ShiftsSettingsRoute } from '@/app/routes/main/general-settings/shifts-settings';
import { WithRoutePolicyGuard } from '@/components/hoc/with-route-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { useGeneralSettingsNavigationLinks } from '@/features/general-settings/hooks';
import { GeneralSettingsNavigation } from '@/features/general-settings/navigation/general-settings-navigation';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function GeneralSettingsRoutes() {
  const { permissions } = usePermissionsData();

  const { generalSettingsNavigationLinks } =
    useGeneralSettingsNavigationLinks();
  const availableRoute = generalSettingsNavigationLinks?.[0].link ?? '';

  return (
    <ContentLayout routeTitle="General settings">
      <GeneralSettingsNavigation />

      <Routes>
        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={permissions?.admin?.position_management?.read}
            />
          }
        >
          <Route path="positions" element={<GeneralPositionsRoute />} />
        </Route>

        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={permissions?.admin?.shift_settings?.read}
            />
          }
        >
          <Route path="shifts-settings" element={<ShiftsSettingsRoute />} />
        </Route>

        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={
                permissions?.admin?.roles?.read ||
                permissions?.admin?.agent?.read
              }
            />
          }
        >
          <Route
            path="roles-and-permissions"
            element={<RolesAndPermissionsRoute />}
          />
        </Route>
        <Route
          path="*"
          element={<Navigate replace to={`../${availableRoute}`} />}
        />
      </Routes>
    </ContentLayout>
  );
}
