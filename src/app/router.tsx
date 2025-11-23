import { BrowserRouter, Outlet, Route, Routes } from 'react-router';

import { AuthRoutes } from '@/app/routes/auth/auth-routes';
import { CompanyRoutes } from '@/app/routes/main/company/company-routes';
import { DashboardRoute } from '@/app/routes/main/dashboard';
import { FinanceRoutes } from '@/app/routes/main/finance/finance-routes';
import { GeneralSettingsRoutes } from '@/app/routes/main/general-settings/general-settings-routes';
import { MembersRoutes } from '@/app/routes/main/members/members-routes';
import { ShiftsRoutes } from '@/app/routes/main/shifts/shifts-routes';
import { StatisticsRoutes } from '@/app/routes/main/statistics/statistics-routes';
import { NotFoundRoute } from '@/app/routes/not-found';
import { ProtectedRoute } from '@/app/routes/protected';
import { UnauthorisedRoute } from '@/app/routes/unauthorised';
import { WithRoutePolicyGuard } from '@/components/hoc/with-route-policy-guard';
import { DashboardLayout } from '@/components/layouts/dashboard-layout';
import { usePermissionsData } from '@/store/permissions/permissions-store';

export function AppRouter() {
  const { sidebar_policies } = usePermissionsData();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Outlet />
              </DashboardLayout>
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<DashboardRoute />} />

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies.generalSettingsPolicy}
              />
            }
          >
            <Route
              path="/general-settings/*"
              element={<GeneralSettingsRoutes />}
            />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies.clientPolicy}
              />
            }
          >
            <Route path="/company/*" element={<CompanyRoutes />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies.membersPolicy}
              />
            }
          >
            <Route path="/members/*" element={<MembersRoutes />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies.shiftsPolicy}
              />
            }
          >
            <Route path="/shifts/*" element={<ShiftsRoutes />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies.statisticsPolicy}
              />
            }
          >
            <Route path="/statistic/*" element={<StatisticsRoutes />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={sidebar_policies.financePolicy}
              />
            }
          >
            <Route path="/finance/*" element={<FinanceRoutes />} />
          </Route>
        </Route>

        <Route path="/auth/*" element={<AuthRoutes />} />
        <Route path="/unauthorised" element={<UnauthorisedRoute />} />
        <Route path="*" element={<NotFoundRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
