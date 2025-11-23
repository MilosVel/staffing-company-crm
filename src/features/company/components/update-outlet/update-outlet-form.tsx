import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import type { IOutlet } from '@/api/crm/dto/base-dto';
import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { Form, Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import {
  updateOutletSchema,
  useUpdateOutlet,
} from '@/features/company/api/mutations/outlet/use-update-outlet';
import { useValidateAddress } from '@/features/company/api/mutations/outlet/use-validate-address';
import { useGetTimezoneFromCoordinates } from '@/features/company/api/queries/outlet/use-get-timezone-from-coordinates';
import { AddressAutocomplete } from '@/features/company/components/create-outlet/address-autocomplete';
import { IncompleteAddress } from '@/features/company/components/create-outlet/incomplete-address';
import { LocationPlaceholder } from '@/features/company/components/create-outlet/location-placeholder';
import { useOutletSelectOptions } from '@/features/company/hooks';
import {
  formatOutletAddress,
  getAddressDetails,
} from '@/features/company/utils';
import { useAutocomplete, useDisclosure } from '@/hooks';
import { AddressMap } from '@/shared/components/address-map';
import { IS_ADDRESSS_VALIDATION_ENABLED } from '@/shared/constants';
import { getAddressGeometry } from '@/shared/utils';
import { isTruthyValue } from '@/utils/common';
import {
  formatPhoneNumber,
  removeLeadingOneFromPhone,
  sanitizePhoneInput,
} from '@/utils/format-phone';

type UpdateOutletFormProps = {
  triggerButton: React.ReactElement;
  outletDetails: IOutlet;
};

export function UpdateOutletForm({
  triggerButton,
  outletDetails,
}: UpdateOutletFormProps) {
  const [isAddressValid, setIsAddressValid] = useState(false);
  const [initialLocation, setInitialLocation] =
    useState<google.maps.places.Place | null>(null);
  const [selectedLocation, setSelectedLocation] =
    useState<google.maps.places.Place | null>(null);
  const [validSelectedLocation, setValidSelectedLocation] =
    useState<google.maps.places.Place | null>(null);

  const disabledAddressChange =
    selectedLocation?.id === validSelectedLocation?.id;

  useEffect(() => {
    if (isAddressValid && selectedLocation) {
      setValidSelectedLocation(selectedLocation);
    }
  }, [isAddressValid, selectedLocation]);

  const updateOutletModal = useDisclosure();
  const addAddressModal = useDisclosure();
  const incompleteAddressModal = useDisclosure();

  const { businessType } = useOutletSelectOptions();

  const { mutate, isPending } = useUpdateOutlet({
    onSuccess: updateOutletModal.close,
  });

  const initialOutletAddress = formatOutletAddress(outletDetails);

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

  const isAddressSameAsInitial = initialOutletAddress === currentOutletAddress;

  const {
    mutate: validateAddressMutation,
    data: addressValidationResult,
    isPending: isValidatingAddress,
  } = useValidateAddress();

  const { lat, lng } = getAddressGeometry(selectedLocation?.location);

  const { data: timezoneFromCoordinates, isPending: isFetchingTimeZone } =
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
            return incompleteAddressModal.open();
          }
          setIsAddressValid(true);
          addAddressModal.close();
        },
      },
    );
  };

  const handleToggleUpdateOutletModal = () => {
    setSelectedLocation(initialLocation);
    setIsAddressValid(false);
    updateOutletModal.toggle();
  };

  const { isGeocoding } = useAutocomplete({
    onLocationSelect: setSelectedLocation,
    geocodingInput: initialOutletAddress,
    setInitialLocation,
  });

  const updateOutletForm = (
    <Form
      options={{
        defaultValues: {
          address: initialOutletAddress,
          email: outletDetails.email,
          name: outletDetails.name,
          phone_number: removeLeadingOneFromPhone(outletDetails.phone_number),
          status: String(outletDetails.status),
          type: String(outletDetails.type),
        },
      }}
      onSubmit={({ name, email, type, status, phone_number }) => {
        if (!timezoneFromCoordinates) {
          return toast.error('Could not determine timezone for this location');
        }

        mutate({
          payload: {
            ...outletDetails,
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
            company_id: outletDetails.company.id,
            email,
            name,
            phone_number: sanitizePhoneInput(phone_number),
            status,
            type,
            timezone: timezoneFromCoordinates,
            week_start_day: outletDetails.week_start_day,
          },
          outletId: outletDetails.id,
        });
      }}
      schema={updateOutletSchema}
      className="mt-2"
    >
      {({
        register,
        control,
        setValue,
        formState: { errors, dirtyFields },
      }) => {
        const isSubmitButtonDisabled = isPending || !isTruthyValue(dirtyFields);
        const locationErrorMessage =
          typeof errors.address === 'undefined' ? '' : 'Address is required';

        const addressPlaceholder = isAddressValid
          ? currentOutletAddress
          : validSelectedLocation?.formattedAddress || initialOutletAddress;

        const handleToggleAddressModal = () => {
          addAddressModal.toggle();
          if (!isAddressValid) {
            setSelectedLocation(validSelectedLocation ?? initialLocation);
            setValue(
              'address',
              validSelectedLocation?.formattedAddress ||
                initialLocation?.formattedAddress ||
                '',
              { shouldValidate: true },
            );
          }
        };

        const handleCancelAddressChange = () => {
          addAddressModal.close();
          setSelectedLocation(initialLocation);
          setValidSelectedLocation(null);
          setValue('address', initialOutletAddress, {
            shouldValidate: true,
            shouldDirty: true,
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

        const handleLocationSelect = (
          place: google.maps.places.Place | null,
        ) => {
          setIsAddressValid(false);
          setSelectedLocation(place);
          setValue('address', place?.formattedAddress as string, {
            shouldValidate: true,
          });
        };

        return (
          <>
            <Input
              type="text"
              label="Outlet name"
              error={errors.name}
              registration={register('name')}
              placeholder="Enter outlet name"
            />

            <LocationPlaceholder
              onPlaceholderClick={addAddressModal.open}
              selectedAddress={addressPlaceholder || ''}
              errorMessage={locationErrorMessage}
              label="Outlet location"
              placeholder="Update outlet location"
            />

            <Input
              type="email"
              label="Outlet email address"
              error={errors.email}
              registration={register('email')}
              placeholder="Enter outlet email address"
            />

            <Input
              type="text"
              label="Outlet phone number"
              error={errors.phone_number}
              registration={register('phone_number')}
              placeholder="(000) 000-0000"
              onChange={handlePhoneNumberChange}
            />

            <Select
              name="type"
              control={control}
              placeholder="Outlet business type"
              options={businessType}
              label="Business type"
              error={errors.type}
              className="py-[9px]"
            />

            <div className="flex gap-x-4 justify-end">
              <Button
                variant="outline"
                disabled={isPending}
                type="button"
                onClick={updateOutletModal.close}
              >
                Cancel
              </Button>
              <Button
                isLoading={isPending || isFetchingTimeZone}
                disabled={isSubmitButtonDisabled || isFetchingTimeZone}
                type="submit"
              >
                Save
              </Button>
            </div>

            <CommonDialog
              title="Street address"
              isOpen={addAddressModal.isOpen}
              onOpenChange={handleToggleAddressModal}
              lightBackdrop
              className="max-w-xl"
              content={
                <div className="my-4 flex flex-col space-y-6">
                  <AddressAutocomplete
                    placeholder={
                      isGeocoding
                        ? 'Geocoding address...'
                        : 'Enter outlet location'
                    }
                    onLocationSelect={handleLocationSelect}
                    error={errors.address}
                    registration={register('address')}
                  />
                  <AddressMap
                    selectedLocation={selectedLocation}
                    mapId="outlet-address-location"
                  />
                  <div className="flex items-end gap-x-3">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isValidatingAddress}
                      onClick={handleCancelAddressChange}
                      className="ml-auto w-fit"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      isLoading={isValidatingAddress}
                      disabled={
                        isValidatingAddress ||
                        isAddressSameAsInitial ||
                        disabledAddressChange
                      }
                      onClick={handleValidateAddress}
                    >
                      Save
                    </Button>
                  </div>
                </div>
              }
            />

            <CommonDialog
              title="Address is incomplete"
              closeButtonText="I understand"
              isOpen={incompleteAddressModal.isOpen}
              onOpenChange={incompleteAddressModal.toggle}
              content={
                <IncompleteAddress
                  addressMissingParts={
                    addressValidationResult?.missing_component_types ?? []
                  }
                  enteredAddress={selectedLocation?.formattedAddress || ''}
                />
              }
              className="max-w-sm"
              lightBackdrop
            />
          </>
        );
      }}
    </Form>
  );

  return (
    <CommonDialog
      title="Update outlet"
      triggerButton={triggerButton}
      isOpen={updateOutletModal.isOpen}
      onOpenChange={handleToggleUpdateOutletModal}
      content={updateOutletForm}
      className="max-w-xl"
    />
  );
}
