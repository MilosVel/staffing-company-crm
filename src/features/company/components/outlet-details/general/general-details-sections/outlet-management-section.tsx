import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { Button } from '@/components/ui/button';
import { useGetOutletAvailableManagers } from '@/features/company/api/queries/outlet/use-get-outlet-available-managers';
import { AddExistingManagerForm } from '@/features/company/components/outlet-details/general/add-existing-manager/add-existing-manager-form';
import { CreateManagerForm } from '@/features/company/components/outlet-details/general/create-manager-form';
import { OutletManagerTable } from '@/features/company/components/outlet-details/general/table/managers-table';
import { usePermissionsData } from '@/store';

type OutletManagementSectionProps = {
  outletId: number;
};

export function OutletManagementSection({
  outletId,
}: OutletManagementSectionProps) {
  const { permissions } = usePermissionsData();

  const hasWritePermission = permissions?.client?.manager?.write;

  const { data: availableManagersList = [], isLoading: isLoadingManagersList } =
    useGetOutletAvailableManagers({
      outletId,
    });

  return (
    <div className="pt-6">
      <div className="mb-6 gap-y-2 flex flex-col md:flex-row md:justify-between md:items-center">
        <p className="font-semibold">Management</p>
        <div className="sm:space-x-3 space-y-3 md:space-y-0">
          <WithContentPolicyGuard isPolicyValid={hasWritePermission}>
            <AddExistingManagerForm
              outletId={outletId}
              availableManagersList={availableManagersList}
              isLoadingManagersList={isLoadingManagersList}
              triggerButton={
                <Button
                  disabled={availableManagersList?.length === 0}
                  variant="outline"
                >
                  Add existing manager
                </Button>
              }
            />
          </WithContentPolicyGuard>
          <WithContentPolicyGuard isPolicyValid={hasWritePermission}>
            <CreateManagerForm
              outletId={outletId}
              triggerButton={<Button variant="outline">Create manager</Button>}
            />
          </WithContentPolicyGuard>
        </div>
      </div>

      <OutletManagerTable />
    </div>
  );
}
