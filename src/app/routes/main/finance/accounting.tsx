import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { InstantSection } from '@/features/finance/components/instant-section';
import { InvoiceSection } from '@/features/finance/components/invoice-section';
import { PayrollSection } from '@/features/finance/components/payroll-section';
import { usePermissionsData } from '@/store';

export function AccountingRoute() {
  const { permissions } = usePermissionsData();

  return (
    <div className="bg-popover mt-4 p-4 min-h-screen">
      <div className="divide-y divide-border [&>*]:py-3 [&>*:first-child]:pt-0 [&>*:last-child]:pb-0">
        <WithContentPolicyGuard
          isPolicyValid={permissions?.accounting?.invoice?.read}
        >
          <InvoiceSection />
        </WithContentPolicyGuard>
        <WithContentPolicyGuard
          isPolicyValid={permissions?.accounting?.instant?.read}
        >
          <InstantSection />
        </WithContentPolicyGuard>
        <WithContentPolicyGuard
          isPolicyValid={permissions?.accounting?.payroll?.read}
        >
          <PayrollSection />
        </WithContentPolicyGuard>
      </div>
    </div>
  );
}
