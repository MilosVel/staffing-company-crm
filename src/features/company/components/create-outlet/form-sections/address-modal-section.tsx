import { type FieldErrors, type UseFormRegister } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { CommonDialog } from '@/components/ui/dialog/common-dialog';
import { AddressAutocomplete } from '@/features/company/components/create-outlet/address-autocomplete';
import { IncompleteAddress } from '@/features/company/components/create-outlet/incomplete-address';
import { AddressMap } from '@/shared/components/address-map';

import type { CreateOutletFormValues } from './form-types';

type AddressModalSectionProps = {
  handleToggleAddressModal: VoidFunction;
  addAddressModal: {
    isOpen: boolean;
    toggle: VoidFunction;
  };
  isIncompleteAddressDialogOpen: boolean;
  toggleIncompleteAddressDialog: VoidFunction;
  selectedLocation: google.maps.places.Place | null;
  handleLocationSelect: (place: google.maps.places.Place | null) => void;
  handleCancelAddressChange: VoidFunction;
  handleValidateAddress: VoidFunction;
  isValidatingAddress: boolean;
  disabledAddressChange: boolean;
  addressValidationResult?: {
    missing_component_types: string[] | null;
  };
  register: UseFormRegister<CreateOutletFormValues>;
  errors: FieldErrors<CreateOutletFormValues>;
};

export const AddressModalSection = ({
  handleToggleAddressModal,
  addAddressModal,
  isIncompleteAddressDialogOpen,
  toggleIncompleteAddressDialog,
  selectedLocation,
  handleLocationSelect,
  handleCancelAddressChange,
  handleValidateAddress,
  isValidatingAddress,
  disabledAddressChange,
  addressValidationResult,
  register,
  errors,
}: AddressModalSectionProps) => {
  return (
    <>
      <CommonDialog
        title="Street address"
        isOpen={addAddressModal.isOpen}
        onOpenChange={handleToggleAddressModal}
        lightBackdrop
        className="max-w-xl"
        content={
          <div className="my-4 flex flex-col space-y-6">
            <AddressAutocomplete
              placeholder={'Enter outlet location'}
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
                disabled={isValidatingAddress || disabledAddressChange}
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
        isOpen={isIncompleteAddressDialogOpen}
        onOpenChange={toggleIncompleteAddressDialog}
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
};
