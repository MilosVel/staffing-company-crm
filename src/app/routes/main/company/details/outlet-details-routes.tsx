import { Navigate, Route, Routes, useNavigate, useParams } from 'react-router';

import { appRoutes } from '@/app/config/app-routes';
import { OutletDetailsRoute } from '@/app/routes/main/company/details/outlet-details';
import { OutletMembersRoute } from '@/app/routes/main/company/details/outlet-members';
import { OutletPositionGroupsRoute } from '@/app/routes/main/company/details/outlet-position-groups';
import { OutletSpecialDatesRoute } from '@/app/routes/main/company/details/outlet-special-dates';
import { PositionsRoute } from '@/app/routes/main/company/details/positions/positions-routes';
import { WithRoutePolicyGuard } from '@/components/hoc/with-route-policy-guard';
import { Button } from '@/components/ui/button';
import { AppLoader } from '@/components/ui/spinner/app-loader';
import { useGetOutletDetails } from '@/features/company/api/queries/outlet/use-get-outlet-details';
import { OutletGeneralInfo } from '@/features/company/components/outlet-details/general/outlet-general-info';
import { OutletDetailsNavigation } from '@/features/company/components/outlet-details/navigation/outlet-details-navigation';
import { useOutletDetailsNavigationLinks } from '@/features/company/hooks';
import { usePermissionsData } from '@/store';

export function OutletDetailsRoutes() {
  const { permissions } = usePermissionsData();

  const { outletDetailsNavigationLinks } = useOutletDetailsNavigationLinks();
  const navigate = useNavigate();

  const { outletId } = useParams();

  const availableRoute = outletDetailsNavigationLinks?.[0].link ?? '';

  const { data: outletDetails, isLoading } = useGetOutletDetails({
    outletId: outletId ?? '',
  });

  const handleGoToCompanyList = () => navigate(appRoutes.main.company.list);

  if (isLoading) {
    return <AppLoader />;
  }

  return (
    <div className="flex flex-col gap-y-4 m-5">
      <Button
        className="w-fit"
        variant="outline"
        onClick={handleGoToCompanyList}
      >
        Go back
      </Button>

      <OutletGeneralInfo outletDetails={outletDetails} />

      <div className="bg-popover dark:bg-sidebar-background/15 rounded-md pb-5 flex flex-col gap-y-4">
        <OutletDetailsNavigation />

        <Routes>
          <Route path="outlet-details" element={<OutletDetailsRoute />} />

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={permissions?.client?.outlet_position?.read}
              />
            }
          >
            <Route path="positions/*" element={<PositionsRoute />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={
                  permissions?.client_member?.outlet_position_assignment
                    ?.read && permissions?.client?.outlet_position?.read
                }
              />
            }
          >
            <Route
              path="position-groups"
              element={<OutletPositionGroupsRoute />}
            />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={
                  permissions?.client_member?.outlet_position_assignment
                    ?.read && permissions?.client?.outlet_position?.read
                }
              />
            }
          >
            <Route path="members" element={<OutletMembersRoute />} />
          </Route>

          <Route
            element={
              <WithRoutePolicyGuard
                isPolicyValid={permissions?.client?.outlet_special_dates?.read}
              />
            }
          >
            <Route path="special-dates" element={<OutletSpecialDatesRoute />} />
          </Route>

          <Route
            path="/*"
            element={<Navigate replace to={`../${availableRoute}`} />}
          />
        </Routes>
      </div>
    </div>
  );
}
