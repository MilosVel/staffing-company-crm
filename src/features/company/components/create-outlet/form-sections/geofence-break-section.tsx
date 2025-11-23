import { SquareM } from 'lucide-react';
import {
  type Control,
  type FieldErrors,
  type UseFormRegister,
} from 'react-hook-form';

import { Input } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import {
  BREAK_DURATION_OPTIONS,
  BREAK_TYPE_OPTIONS,
  HOURS_OPTIONS,
  MINUTES_OPTIONS,
} from '@/features/company/config';

import type { CreateOutletFormValues } from './form-types';

type GeofenceBreakSectionProps = {
  control: Control<CreateOutletFormValues>;
  register: UseFormRegister<CreateOutletFormValues>;
  errors: FieldErrors<CreateOutletFormValues>;
  isFixedBreak: boolean;
  handleBreakTypeChange: (value: string | string[]) => void;
  handleHoursChange: VoidFunction;
};

export const GeofenceBreakSection = ({
  control,
  register,
  errors,
  isFixedBreak,
  handleBreakTypeChange,
  handleHoursChange,
}: GeofenceBreakSectionProps) => {
  return (
    <div>
      <Input
        id="radius"
        label="Geofence radius in meters"
        type="text"
        registration={register('radius')}
        placeholder="Enter geofence radius"
        endIcon={<SquareM strokeWidth={1.5} className="size-4" />}
        error={errors.radius}
      />

      <div className="mt-3 space-y-2">
        <Select
          error={errors.break_type}
          name="break_type"
          control={control}
          label="Break Type"
          options={BREAK_TYPE_OPTIONS}
          placeholder="Select break type"
          className="py-[11px]"
          maxMenuHeight={90}
          isClearable={false}
          onChange={handleBreakTypeChange}
        />

        {isFixedBreak && (
          <>
            <Select
              error={errors.break_duration_in_minutes}
              name="break_duration_in_minutes"
              control={control}
              label="Break duration"
              options={BREAK_DURATION_OPTIONS}
              placeholder="Select break duration"
              className="py-[11px]"
              maxMenuHeight={90}
              isClearable={false}
            />

            <p>Break Applied After</p>
            <div className="grid grid-cols-1 md:grid-cols-2 justify-start gap-4 mb-4">
              <Select
                error={errors.hours}
                name="hours"
                control={control}
                label="Hours"
                options={HOURS_OPTIONS}
                placeholder="Select hours"
                className="py-[11px]"
                maxMenuHeight={90}
                isClearable={false}
                onChange={handleHoursChange}
              />

              <Select
                error={errors.minutes}
                name="minutes"
                control={control}
                label="Minutes"
                options={MINUTES_OPTIONS}
                placeholder="Select minutes"
                className="py-[11px]"
                maxMenuHeight={90}
                isClearable={false}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
};
