import { compareAsc, parseISO } from 'date-fns';
import { useMemo } from 'react';
import { useParams } from 'react-router';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ContentLayout } from '@/components/layouts/content-layout';
import { Button } from '@/components/ui/button';
import { MultipleDaysDatePicker } from '@/components/ui/date-picker';
import { useAddOutletSpecialDates } from '@/features/company/api/mutations/outlet/use-add-outlet-special-dates';
import { useDeleteAllOutletSpecialDates } from '@/features/company/api/mutations/outlet/use-delete-all-outlet-special-dates';
import { useGetOutletDetails } from '@/features/company/api/queries/outlet/use-get-outlet-details';
import { useGetOutletSpecialDates } from '@/features/company/api/queries/outlet/use-get-outlet-special-dates';
import { DeleteAllSpecialDatesDialogConfirmation } from '@/features/company/components/outlet-details/special-dates/delete-all-special-dates-confirmation';
import { SpecialDatesLoader } from '@/features/company/components/outlet-details/special-dates/special-dates-loader';
import { SpecialDatesTable } from '@/features/company/components/outlet-details/special-dates/special-dates-table';
import { useDisclosure } from '@/hooks';
import { usePermissionsData } from '@/store/permissions/permissions-store';
import { formatDateToString } from '@/utils/format-date';

export function OutletSpecialDatesRoute() {
  const { permissions } = usePermissionsData();
  const { outletId } = useParams();

  const { data: specialDates = [], isLoading: isLoadingSpecialDates } =
    useGetOutletSpecialDates({
      outletId: outletId ?? '',
    });

  const deleteAllSpecialDatesActions = useDisclosure();

  const {
    mutate: handleDeleteAllOutletSpecialDates,
    isPending: isDeletingAllOutletSpecialDates,
  } = useDeleteAllOutletSpecialDates({
    onSuccess: () => {
      deleteAllSpecialDatesActions.close();
    },
  });

  const { mutate: handleAddSpecialDates, isPending: isAddingSpecialDates } =
    useAddOutletSpecialDates();

  const { data: outletDetails } = useGetOutletDetails({
    outletId: outletId ?? '',
  });

  const initialDates = useMemo(() => {
    return specialDates?.map((date) => new Date(date));
  }, [specialDates]);

  if (!outletDetails?.id) {
    return (
      <ContentLayout>
        <p className="font-semibold mb-4">Special Dates</p>
        <SpecialDatesLoader />
      </ContentLayout>
    );
  }

  const { timezone } = outletDetails;

  const onSubmitDate = async (dates: Date[]) => {
    const formattedInputDates = dates.map((date) =>
      formatDateToString({
        date,
        timezone,
        formatOption: 'yyyy-MM-dd',
      }),
    );

    const specialDatesSet = new Set(specialDates);

    const datesToAdd = formattedInputDates.filter(
      (date) => !specialDatesSet.has(date),
    );

    if (datesToAdd.length) {
      handleAddSpecialDates({
        outletId: outletId as string,
        addSpecialDatesPayload: datesToAdd,
      });
    }
  };

  const handleConfirmDeleteAllSpecialDates = () => {
    handleDeleteAllOutletSpecialDates({
      outletId: outletId as string,
    });
  };

  const sortedSpecialDates = specialDates
    .toSorted((a, b) => compareAsc(parseISO(a), parseISO(b)))
    .map((date) => {
      return {
        date,
        formattedDate: formatDateToString({
          date: new Date(date),
          timezone: outletDetails?.timezone,
          formatOption: 'MM/dd/yyyy, EEEE',
        }),
      };
    });

  return (
    <>
      <ContentLayout>
        <p className="font-semibold mb-4">Special Dates</p>

        <WithContentPolicyGuard
          isPolicyValid={permissions?.client?.outlet_special_dates?.write}
        >
          <div className="mb-6 flex gap-2 items-center justify-between">
            <MultipleDaysDatePicker
              excludeDates={specialDates.map((date) => new Date(date))}
              key={JSON.stringify(sortedSpecialDates)}
              isDisabled={isAddingSpecialDates}
              placeholder="Select date(s)"
              className="min-w-[215px] max-w-md w-full"
              initialDates={initialDates}
              onSubmitDate={onSubmitDate}
              hideClearButton
            />

            {specialDates?.length > 0 && (
              <Button
                variant="ghost"
                className="mt-3 text-destructive hover:text-destructive/90 mx-0 px-0"
                onClick={deleteAllSpecialDatesActions.open}
                disabled={isDeletingAllOutletSpecialDates}
              >
                Clear All
              </Button>
            )}
          </div>
        </WithContentPolicyGuard>

        <SpecialDatesTable
          isLoading={isLoadingSpecialDates}
          data={sortedSpecialDates}
        />
      </ContentLayout>

      <DeleteAllSpecialDatesDialogConfirmation
        isOpen={deleteAllSpecialDatesActions.isOpen}
        onOpenChange={deleteAllSpecialDatesActions.toggle}
        onConfirm={handleConfirmDeleteAllSpecialDates}
        isLoading={isDeletingAllOutletSpecialDates}
      />
    </>
  );
}
