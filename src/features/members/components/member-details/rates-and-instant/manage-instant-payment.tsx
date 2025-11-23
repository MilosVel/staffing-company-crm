import { Label } from '@radix-ui/react-label';
import { CheckIcon } from 'lucide-react';

import type { IMember } from '@/api/crm/dto/base-dto';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useManageInstantPayment } from '@/features/members/api/mutations/rates-and-instant/use-manage-instant-payment';
import {
  INSTANT_PAYMENT_OPTIONS,
  type InstantPayment,
} from '@/features/members/config';
import { usePermissionsData } from '@/store';
import { cn } from '@/utils/theme';

type ManageInstantPaymentProps = {
  memberDetails: IMember | undefined;
};

export function ManageInstantPayment({
  memberDetails,
}: ManageInstantPaymentProps) {
  const { permissions } = usePermissionsData();

  const canChangeInstantPayment = permissions?.member?.instant_payment?.write;

  const { mutate, isPending } = useManageInstantPayment();

  const handleSelectPaymentOption = (paymentOption: InstantPayment) => () => {
    mutate({ member_id: String(memberDetails?.id), value: paymentOption });
  };

  return (
    <ContentLayout>
      {isPending && <Spinner fullScreen />}
      <div className="flex flex-col space-y-4">
        <Label className="font-semibold">Instant Payment</Label>
        <div className="grid md:grid-cols-3 gap-4 md:flex">
          {INSTANT_PAYMENT_OPTIONS.map((option) => {
            const isSelected = memberDetails?.instant_payments === option.value;

            return (
              <Button
                key={option.value}
                variant="outline"
                className={cn(`border-2 disabled:opacity-100`, {
                  'border-primary bg-primary/10': isSelected,
                })}
                icon={
                  isSelected && (
                    <CheckIcon strokeWidth={1.5} className="size-5" />
                  )
                }
                withIconSpacing={false}
                onClick={handleSelectPaymentOption(option.value)}
                disabled={isPending || isSelected || !canChangeInstantPayment}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>
    </ContentLayout>
  );
}
