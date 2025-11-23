import { useParams } from 'react-router';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { useGetOutletDetails } from '@/features/company/api/queries/outlet/use-get-outlet-details';
import { OutletConfigurationSection } from '@/features/company/components/outlet-details/general/general-details-sections/outlet-configuration-section';
import { OutletGeneralSection } from '@/features/company/components/outlet-details/general/general-details-sections/outlet-general-section';
import { OutletHistorySection } from '@/features/company/components/outlet-details/general/general-details-sections/outlet-history-sections';
import { OutletManagementSection } from '@/features/company/components/outlet-details/general/general-details-sections/outlet-management-section';
import { usePermissionsData } from '@/store';

export function OutletDetailsRoute() {
  const { permissions } = usePermissionsData();
  const { outletId } = useParams();
  const hasWritePermission = permissions?.client?.outlet?.write;

  const { data: outletDetails } = useGetOutletDetails({
    outletId: outletId ?? '',
  });

  if (!outletDetails?.id) return <></>;

  return (
    <ContentLayout>
      <OutletGeneralSection
        outletDetails={outletDetails}
        hasWritePermission={hasWritePermission}
      />

      <OutletConfigurationSection
        outletDetails={outletDetails}
        hasWritePermission={hasWritePermission}
      />

      <WithContentPolicyGuard
        isPolicyValid={permissions?.client?.manager?.read}
      >
        <OutletManagementSection outletId={outletDetails.id} />
      </WithContentPolicyGuard>

      <OutletHistorySection outletDetails={outletDetails} />
    </ContentLayout>
  );
}
