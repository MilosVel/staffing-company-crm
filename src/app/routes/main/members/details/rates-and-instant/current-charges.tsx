import { useMemo, useState } from 'react';
import { useParams } from 'react-router';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Button } from '@/components/ui/button';
import { useGetMemberDetails } from '@/features/members/api/queries/profile/use-get-member-details';
import { useGetMemberOutletPositionsPrices } from '@/features/members/api/queries/rates-and-instant/use-get-member-outlet-position-prices';
import { useGetMemberOutletPositions } from '@/features/members/api/queries/rates-and-instant/use-get-member-outlet-positions';
import { useGetMemberOutlets } from '@/features/members/api/queries/rates-and-instant/use-get-member-outlets';
import { CreateMemberOutletPositionForm } from '@/features/members/components/member-details/outlets-positions/create-member-outlet-position-form';
import { MemberOutletPositionsTable } from '@/features/members/components/member-details/outlets-positions/member-outlet-positions-table';
import { useGetMemberOutletPositionsSelectOptions } from '@/features/members/hooks';
import { usePermissionsData } from '@/store';

export function MemberCurrentChargesRoute() {
  const [selectedOutletId, setSelectedOutletId] = useState('');

  const { memberId } = useParams<{ memberId: string }>();

  const { permissions } = usePermissionsData();

  const { data: memberDetails } = useGetMemberDetails({
    memberId: memberId || '',
  });

  const { data: memberOutlets = [] } = useGetMemberOutlets(
    String(memberDetails?.id),
  );

  const { data: memberOutletPositionsPrices = [], isLoading } =
    useGetMemberOutletPositionsPrices(String(memberDetails?.id));

  const memberOutletPositionsPricesIds = useMemo(() => {
    return new Set(
      memberOutletPositionsPrices
        .filter((p) => p.outlet_id === Number(selectedOutletId))
        .map((p) => p.position_id),
    );
  }, [memberOutletPositionsPrices, selectedOutletId]);

  const { data: memberOutletPositions = [] } = useGetMemberOutletPositions({
    member_id: String(memberDetails?.id),
    outlet_id: selectedOutletId,
  });

  const availableMemberOutletPositions = memberOutletPositions.filter(
    (position) => !memberOutletPositionsPricesIds.has(position.id),
  );

  const { memberOutletPositionsSelectOptions } =
    useGetMemberOutletPositionsSelectOptions(availableMemberOutletPositions);

  const isAddRateButtonHidden = memberOutlets.length === 0;

  return (
    <ContentLayout>
      {!isAddRateButtonHidden && (
        <WithContentPolicyGuard
          isPolicyValid={
            permissions?.client_member?.outlet_position_assignment?.write
          }
        >
          <CreateMemberOutletPositionForm
            memberOutlets={memberOutlets}
            memberId={String(memberDetails?.id)}
            selectedOutletId={selectedOutletId}
            setSelectedOutletId={setSelectedOutletId}
            memberOutletPositionsSelectOptions={
              memberOutletPositionsSelectOptions
            }
            triggerButton={
              <Button
                type="button"
                className="mb-4 ml-auto block"
                variant="outline"
              >
                Add Member Rates for Outlet Position
              </Button>
            }
          />
        </WithContentPolicyGuard>
      )}

      <MemberOutletPositionsTable
        isLoading={isLoading}
        data={memberOutletPositionsPrices}
      />
    </ContentLayout>
  );
}
