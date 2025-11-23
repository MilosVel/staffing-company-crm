import { Navigate, Route, Routes, useParams } from 'react-router';

import { MemberChargesHistoryRoute } from '@/app/routes/main/members/details/rates-and-instant/charges-history';
import { MemberCurrentChargesRoute } from '@/app/routes/main/members/details/rates-and-instant/current-charges';
import { WithRoutePolicyGuard } from '@/components/hoc/with-route-policy-guard';
import { useGetMemberDetails } from '@/features/members/api/queries/profile/use-get-member-details';
import { RatesNavigation } from '@/features/members/components/member-details/navigation/rates-navigation';
import { ManageInstantPayment } from '@/features/members/components/member-details/rates-and-instant/manage-instant-payment';
import { usePermissionsData } from '@/store';

export const RatesAndInstantRoute = () => {
  const { permissions } = usePermissionsData();
  const { memberId } = useParams<{ memberId: string }>();

  const { data: memberDetails } = useGetMemberDetails({
    memberId: memberId || '',
  });

  return (
    <>
      <ManageInstantPayment memberDetails={memberDetails} />

      <RatesNavigation />

      <Routes>
        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={
                permissions?.client_member?.outlet_position_assignment?.read
              }
            />
          }
        >
          <Route
            path="current-charges"
            element={<MemberCurrentChargesRoute />}
          />
        </Route>

        <Route
          element={
            <WithRoutePolicyGuard
              isPolicyValid={
                permissions?.client_member?.outlet_position_assignment?.read
              }
            />
          }
        >
          <Route
            path="charges-history"
            element={<MemberChargesHistoryRoute />}
          />
        </Route>

        <Route
          path="/*"
          element={<Navigate replace to="../current-charges" />}
        />
      </Routes>
    </>
  );
};
