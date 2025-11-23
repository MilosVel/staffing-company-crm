import {
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form';

import { Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { LocationPlaceholder } from '@/features/company/components/create-outlet/location-placeholder';
import type { SelectOption } from '@/types';

import type { CreateOutletFormValues } from './form-types';

type OutletBasicInfoSectionProps = {
  control: Control<CreateOutletFormValues>;
  register: UseFormRegister<CreateOutletFormValues>;
  errors: FieldErrors<CreateOutletFormValues>;
  selectedAddress: string | undefined | null;
  locationErrorMessage: string;
  openAddressModal: VoidFunction;
  handlePhoneNumberChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  businessType: SelectOption[];
  outletStatus: SelectOption[];
  weekdayOptions: SelectOption[];
};

export const OutletBasicInfoSection = ({
  control,
  register,
  errors,
  selectedAddress,
  locationErrorMessage,
  openAddressModal,
  handlePhoneNumberChange,
  businessType,
  outletStatus,
  weekdayOptions,
}: OutletBasicInfoSectionProps) => {
  return (
    <>
      <Input
        type="text"
        label="Outlet name"
        error={errors.outlet_name}
        registration={register('outlet_name')}
        placeholder="Enter outlet name"
      />

      <LocationPlaceholder
        onPlaceholderClick={openAddressModal}
        selectedAddress={selectedAddress || ''}
        errorMessage={locationErrorMessage}
        label="Outlet location"
        placeholder="Add outlet location"
        className="py-[11px]"
      />

      <div className="grid md:grid-cols-2 md:gap-x-3 gap-y-5">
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
      </div>

      <div className="grid md:grid-cols-3 md:gap-x-3 gap-y-5">
        <Select
          name="type"
          control={control}
          placeholder="Outlet business type"
          options={businessType}
          label="Business type"
          error={errors.type}
          className="py-[9px]"
        />

        <Select
          name="status"
          control={control}
          placeholder="Outlet status"
          options={outletStatus}
          label="Outlet status"
          error={errors.status}
          className="py-[9px]"
        />

        <Select
          name="week_start_day"
          control={control}
          placeholder="Select week start day"
          options={weekdayOptions}
          label="Week start day"
          error={errors.week_start_day}
          className="py-[9px]"
          maxMenuHeight={140}
        />
      </div>

      <div>
        <Select
          name="invoice_day"
          control={control}
          placeholder="Select invoice day"
          options={weekdayOptions}
          label="Invoice day"
          error={errors.invoice_day}
          className="py-[9px]"
          maxMenuHeight={120}
          isClearable={false}
        />
      </div>
    </>
  );
};
