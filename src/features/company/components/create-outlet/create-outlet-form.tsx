import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form } from '@/components/ui/form';
import { useCreateCompany } from '@/features/company/api/mutations/company/use-create-company';
import {
  createCompanyWithOutletSchema,
  useCreateOutlet,
} from '@/features/company/api/mutations/outlet/use-create-outlet';
import { useValidateAddress } from '@/features/company/api/mutations/outlet/use-validate-address';
import { useGetTimezoneFromCoordinates } from '@/features/company/api/queries/outlet/use-get-timezone-from-coordinates';
import { AddressModalSection } from '@/features/company/components/create-outlet/form-sections/address-modal-section';
import { CompanySelectionSection } from '@/features/company/components/create-outlet/form-sections/company-selection-section';
import { FormActionsSection } from '@/features/company/components/create-outlet/form-sections/form-actions-section';
import type { CreateOutletFormValues } from '@/features/company/components/create-outlet/form-sections/form-types';
import { GeofenceBreakSection } from '@/features/company/components/create-outlet/form-sections/geofence-break-section';
import { OutletBasicInfoSection } from '@/features/company/components/create-outlet/form-sections/outlet-basic-info-section';
import { ShiftDurationSection } from '@/features/company/components/create-outlet/form-sections/shift-duration-section';
import {
  BREAK_APPLIED_AFTER_MINUTES,
  DEFAULT_BREAK_DURATION_IN_MINUTES,
} from '@/features/company/config';
import {
  useCompanySelectOptions,
  useOutletSelectOptions,
} from '@/features/company/hooks';
import {
  formatOutletAddress,
  getAddressDetails,
} from '@/features/company/utils';
import { useDisclosure } from '@/hooks';
import { useGetShiftsSettings } from '@/shared/api/queries/';
import { BREAK_TYPE, IS_ADDRESSS_VALIDATION_ENABLED } from '@/shared/constants';
import { getAddressGeometry } from '@/shared/utils';
import { isFile } from '@/utils/common';
import { createWeekdayOptions } from '@/utils/create-weekdays';
import { formatPhoneNumber, sanitizePhoneInput } from '@/utils/format-phone';
import {
  formatMinutesInFullTime,
  generateHoursOptions,
  generateMinutesOptions,
} from '@/utils/format-time';
import { handleError } from '@/utils/handle-error';

const WEEKDAY_OPTIONS = createWeekdayOptions({ weeknameAsValue: true });

const MINUTES_OPTIONS = generateMinutesOptions();
const HOURS_OPTIONS = generateHoursOptions();

type CreateOutletFormProps = {
  triggerButton: React.ReactElement;
};

export function CreateOutletForm({ triggerButton }: CreateOutletFormProps) {
  const [isAddressValid, setIsAddressValid] = useState(false);
  const createOutletModal = useDisclosure();
  const addAddressModal = useDisclosure();

  const [selectedLocation, setSelectedLocation] =
    useState<google.maps.places.Place | null>(null);
  const [validSelectedLocation, setValidSelectedLocation] =
    useState<google.maps.places.Place | null>(null);
  const [percentageUploaded, setPercentageUploaded] = useState(0);

  const disabledAddressChange =
    selectedLocation?.id === validSelectedLocation?.id;

  useEffect(() => {
    if (isAddressValid && selectedLocation) {
      setValidSelectedLocation(selectedLocation);
    }
  }, [isAddressValid, selectedLocation]);

  const { data: shiftsSettingsData } = useGetShiftsSettings();

  const {
    mutate: validateAddressMutation,
    data: addressValidationResult,
    isPending: isValidatingAddress,
  } = useValidateAddress();

  const {
    toggle: toggleIncompleteAddressDialog,
    isOpen: isIncompleteAddressDialogOpen,
  } = useDisclosure();

  const { mutateAsync: handleCreateCompany, isPending: isCreatingCompany } =
    useCreateCompany();

  const {
    mutateAsync: handleCreateCompanyOutlet,
    isPending: isCreatingOutlet,
  } = useCreateOutlet({
    onSuccess: () => {
      setPercentageUploaded(0);
      createOutletModal.close();
    },
  });

  const { outletStatus, businessType } = useOutletSelectOptions();
  const { companyListOptions } = useCompanySelectOptions();

  const addressDetails = getAddressDetails(
    selectedLocation?.addressComponents || [],
  );

  const currentOutletAddress = formatOutletAddress({
    country: addressDetails.country,
    state:
      addressDetails.administrative_area_level_1 ||
      addressDetails.administrative_area_level_2 ||
      addressDetails.sublocality_level_1 ||
      '',
    city: addressDetails.locality,
    zip: addressDetails.postal_code,
    street: addressDetails.route,
    street_number: addressDetails.street_number,
  });

  const { lat, lng } = getAddressGeometry(selectedLocation?.location);

  const { data: timezoneFromCoordinates, isFetching } =
    useGetTimezoneFromCoordinates({
      latitude: lat,
      longitude: lng,
    });

  const handleValidateAddress = async () => {
    if (!IS_ADDRESSS_VALIDATION_ENABLED) {
      setIsAddressValid(true);
      addAddressModal.close();
      return;
    }

    const addressDetails = getAddressDetails(
      selectedLocation?.addressComponents || [],
    );
    validateAddressMutation(
      {
        address: selectedLocation?.formattedAddress || '',
        region_code: addressDetails.country,
        locality: addressDetails.locality,
      },
      {
        onSuccess: (data) => {
          if (!data.address_complete) {
            return toggleIncompleteAddressDialog();
          }
          setIsAddressValid(true);
          addAddressModal.close();
        },
      },
    );
  };

  const handleToggleCreateOutletForm = () => {
    createOutletModal.toggle();
    setIsAddressValid(false);
    setSelectedLocation(null);
    setValidSelectedLocation(null);
  };

  const handleCloseCreateOutletModal = () => {
    setSelectedLocation(null);
    setValidSelectedLocation(null);
    createOutletModal.close();
  };

  const isFormButtonsDisabled = isCreatingCompany || isCreatingOutlet;

  const handleFormSubmit = async (formValues: CreateOutletFormValues) => {
    try {
      let companyIdToSend = +formValues.company_id;

      if (!companyIdToSend) {
        const file = isFile(formValues.company_logo);

        const companyData = await handleCreateCompany({
          payload: { name: formValues.company_name },
          companyLogo: file,
          onUploadProgress: setPercentageUploaded,
        });

        companyIdToSend = companyData.id;
      }

      if (!timezoneFromCoordinates) {
        return toast.error('Could not determine timezone for this location');
      }

      const minTotalInMinutes =
        parseInt(formValues.minimum_shift_hours) * 60 +
        parseInt(formValues.minimum_shift_minutes);
      const maxTotalInMinutes =
        parseInt(formValues.maximum_shift_hours) * 60 +
        parseInt(formValues.maximum_shift_minutes);

      const createCompanyOutletPayload = {
        name: formValues.outlet_name,
        country: addressDetails.country,
        state:
          addressDetails.administrative_area_level_1 ||
          addressDetails.administrative_area_level_2 ||
          addressDetails.sublocality_level_1,
        city: addressDetails.locality,
        zip: addressDetails.postal_code,
        street: addressDetails.route,
        street_number: addressDetails.street_number,
        latitude: lat,
        longitude: lng,
        company_id: companyIdToSend,
        email: formValues.email,
        phone_number: sanitizePhoneInput(formValues.phone_number),
        status: formValues.status,
        type: formValues.type,
        timezone: timezoneFromCoordinates,
        week_start_day: formValues.week_start_day,
        geofence_radius_in_meters: +formValues.radius,
        min_shift_length_in_minutes:
          formValues.use_default_values_minimum_duration
            ? null
            : minTotalInMinutes,
        max_shift_length_in_minutes:
          formValues.use_default_values_maximum_duration
            ? null
            : maxTotalInMinutes,
        default_min_shift_length:
          formValues.use_default_values_minimum_duration,
        default_max_shift_length:
          formValues.use_default_values_maximum_duration,
        invoice_day: formValues.invoice_day,
      };

      const companyBreakPayload: {
        break_type: string;
        break_duration_in_minutes?: number;
        break_after_work_period_in_minutes?: number;
      } = {
        break_type: formValues.break_type,
      };

      if (
        formValues.break_type === BREAK_TYPE.FIXED &&
        formValues?.break_duration_in_minutes &&
        formValues?.hours &&
        formValues?.minutes
      ) {
        companyBreakPayload.break_duration_in_minutes = parseInt(
          formValues?.break_duration_in_minutes,
        );
        companyBreakPayload.break_after_work_period_in_minutes =
          parseInt(formValues?.hours) * 60 + parseInt(formValues?.minutes);
      }

      await handleCreateCompanyOutlet({
        ...createCompanyOutletPayload,
        ...companyBreakPayload,
      });
    } catch (error) {
      toast.error(handleError(error as Error));
    }
  };

  return (
    <CommonDialog
      title="Add outlet"
      triggerButton={triggerButton}
      isOpen={createOutletModal.isOpen}
      onOpenChange={handleToggleCreateOutletForm}
      className="max-w-2xl"
      content={
        <Form
          options={{
            defaultValues: {
              create_new_company: false,
              company_id: '',
              company_name: '',
              company_logo: null,
              outlet_name: '',
              address: '',
              email: '',
              type: '',
              status: '',
              phone_number: '',
              week_start_day: '',
              radius: '',
              use_default_values_minimum_duration: false,
              use_default_values_maximum_duration: false,
              minimum_shift_hours: '',
              minimum_shift_minutes: '',
              maximum_shift_hours: '',
              maximum_shift_minutes: '',
              break_type: '',
              break_duration_in_minutes: '',
              hours: '',
              minutes: '',
              invoice_day: '',
            },
            shouldFocusError: false,
          }}
          onSubmit={handleFormSubmit}
          schema={createCompanyWithOutletSchema}
          className="mt-2"
        >
          {({
            register,
            control,
            setValue,
            watch,
            formState: { errors },
            trigger,
          }) => {
            const formValues = watch();

            const handleToggleAddressModal = () => {
              addAddressModal.toggle();
              if (!isAddressValid) {
                setSelectedLocation(validSelectedLocation);
                setValue(
                  'address',
                  validSelectedLocation?.formattedAddress || '',
                  { shouldValidate: true },
                );
              }
            };

            const handleCancelAddressChange = () => {
              addAddressModal.close();
              setSelectedLocation(null);
              setValidSelectedLocation(null);
              setValue('address', '', { shouldValidate: true });
            };

            const isFixedBreak = formValues.break_type === BREAK_TYPE.FIXED;

            const handleHoursChange = () => {
              setValue('minutes', '0');
              trigger(['hours', 'minutes']);
            };
            const handleBreakTypeChange = (value: string | string[]) => {
              if (typeof value !== 'string') return;

              setValue(
                'break_duration_in_minutes',
                String(DEFAULT_BREAK_DURATION_IN_MINUTES),
                { shouldDirty: true },
              );
              setValue(
                'hours',
                String(
                  formatMinutesInFullTime(BREAK_APPLIED_AFTER_MINUTES).hours,
                ),
                { shouldDirty: true },
              );
              setValue(
                'minutes',
                String(
                  formatMinutesInFullTime(BREAK_APPLIED_AFTER_MINUTES).minutes,
                ),
                { shouldDirty: true },
              );
            };

            const handleClickCreateNewCompany = () => {
              setValue('create_new_company', true);
              setValue('company_id', '', {
                shouldValidate: true,
              });
            };

            const handleClickUseExistingCompany = () => {
              setValue('create_new_company', false);
              setValue('company_name', '', {
                shouldValidate: true,
              });
              setValue('company_logo', null, {
                shouldValidate: true,
              });
            };

            const handleLocationSelect = (
              place: google.maps.places.Place | null,
            ) => {
              setIsAddressValid(false);
              setSelectedLocation(place);
              setValue('address', place?.formattedAddress as string, {
                shouldValidate: true,
              });
            };

            const handlePhoneNumberChange = (
              event: React.ChangeEvent<HTMLInputElement>,
            ) => {
              const formattedValue = formatPhoneNumber(event.target.value);
              setValue('phone_number', formattedValue, {
                shouldValidate: true,
                shouldDirty: true,
              });
            };

            const locationErrorMessage =
              typeof errors.address === 'undefined'
                ? ''
                : 'Address is required';

            return (
              <>
                <CompanySelectionSection
                  control={control}
                  createNewCompany={formValues.create_new_company}
                  companyListOptions={companyListOptions}
                  handleClickCreateNewCompany={handleClickCreateNewCompany}
                  handleClickUseExistingCompany={handleClickUseExistingCompany}
                  errors={errors}
                  register={register}
                  percentageUploaded={percentageUploaded}
                />

                <OutletBasicInfoSection
                  control={control}
                  register={register}
                  errors={errors}
                  selectedAddress={currentOutletAddress}
                  locationErrorMessage={locationErrorMessage}
                  openAddressModal={addAddressModal.open}
                  handlePhoneNumberChange={handlePhoneNumberChange}
                  businessType={businessType}
                  outletStatus={outletStatus}
                  weekdayOptions={WEEKDAY_OPTIONS}
                />

                <GeofenceBreakSection
                  control={control}
                  register={register}
                  errors={errors}
                  isFixedBreak={isFixedBreak}
                  handleHoursChange={handleHoursChange}
                  handleBreakTypeChange={handleBreakTypeChange}
                />

                <ShiftDurationSection
                  control={control}
                  setValue={setValue}
                  trigger={trigger}
                  errors={errors}
                  formValues={formValues}
                  hoursOptions={HOURS_OPTIONS}
                  minutesOptions={MINUTES_OPTIONS}
                  defaultMinDuration={
                    shiftsSettingsData?.min_shift_length_in_minutes || 0
                  }
                  defaultMaxDuration={
                    shiftsSettingsData?.max_shift_length_in_minutes || 0
                  }
                />

                <FormActionsSection
                  isFormButtonsDisabled={isFormButtonsDisabled}
                  isFetching={isFetching}
                  handleCloseCreateOutletModal={handleCloseCreateOutletModal}
                />

                <AddressModalSection
                  handleToggleAddressModal={handleToggleAddressModal}
                  addAddressModal={addAddressModal}
                  isIncompleteAddressDialogOpen={isIncompleteAddressDialogOpen}
                  toggleIncompleteAddressDialog={toggleIncompleteAddressDialog}
                  selectedLocation={selectedLocation}
                  handleLocationSelect={handleLocationSelect}
                  handleCancelAddressChange={handleCancelAddressChange}
                  handleValidateAddress={handleValidateAddress}
                  isValidatingAddress={isValidatingAddress}
                  disabledAddressChange={disabledAddressChange}
                  addressValidationResult={addressValidationResult}
                  register={register}
                  errors={errors}
                />
              </>
            );
          }}
        </Form>
      }
    />
  );
}
