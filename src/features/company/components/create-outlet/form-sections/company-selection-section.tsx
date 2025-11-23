import {
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form';

import { Avatar } from '@/components/ui/avatar';
import { Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { UploadInput } from '@/components/ui/form/upload-input';
import { type SelectOption } from '@/types';

import type { CreateOutletFormValues } from './form-types';

type CompanySelectionSectionProps = {
  control: Control<CreateOutletFormValues>;
  createNewCompany: boolean;
  companyListOptions: SelectOption[];
  handleClickCreateNewCompany: VoidFunction;
  handleClickUseExistingCompany: VoidFunction;
  errors: FieldErrors<CreateOutletFormValues>;
  register: UseFormRegister<CreateOutletFormValues>;
  percentageUploaded: number;
};

export const CompanySelectionSection = ({
  control,
  createNewCompany,
  companyListOptions,
  handleClickCreateNewCompany,
  handleClickUseExistingCompany,
  errors,
  register,
  percentageUploaded,
}: CompanySelectionSectionProps) => {
  return (
    <>
      {!createNewCompany && (
        <div>
          <Select
            name="company_id"
            control={control}
            placeholder="Select company from list"
            options={companyListOptions}
            label="Company"
            error={errors.company_id}
            className="py-[9px]"
            formatOptionLabel={(company) => {
              const companyToSelect = company as SelectOption;
              return (
                <div className="flex items-center gap-x-3">
                  <Avatar
                    photo={companyToSelect.data?.image as string}
                    placeholderFallback="company"
                    alt="company-image"
                    className="w-[50px]"
                  />
                  <span>{company.label}</span>
                </div>
              );
            }}
          />
          <button
            type="button"
            onClick={handleClickCreateNewCompany}
            className="mt-1.5 text-primary cursor-pointer"
          >
            Not in list? Create new company
          </button>
        </div>
      )}

      {createNewCompany && (
        <div>
          <div className="flex flex-col gap-y-3">
            <Input
              type="text"
              label="Company"
              error={errors.company_name}
              registration={register('company_name')}
              placeholder="Enter company name"
            />

            <UploadInput
              control={control}
              accept="image/jpg, image/jpeg, image/png"
              name="company_logo"
              label="Company logo"
              error={errors.company_logo}
              percentageUploaded={percentageUploaded}
            />
          </div>
          <button
            type="button"
            onClick={handleClickUseExistingCompany}
            className="mt-1.5 text-primary cursor-pointer"
          >
            Use existing company
          </button>
        </div>
      )}
    </>
  );
};
