import { useCallback } from 'react';
import {
  Controller,
  type Control,
  type FieldErrors,
  type UseFormSetValue,
  type UseFormTrigger,
  type UseFormWatch,
} from 'react-hook-form';

import { Label } from '@/components/ui/form';
import { Select } from '@/components/ui/form/select';
import { Switch } from '@/components/ui/switch/switch';
import type { ShiftDurationFormValues } from '@/features/company/components/update-outlet/shift-duration/shift-duration-constants';
import {
  HOURS_OPTIONS,
  MINUTES_OPTIONS,
} from '@/features/company/components/update-outlet/shift-duration/shift-duration-constants';
import { formatMinutesInFullTime } from '@/utils/format-time';

type ShiftDurationFormItemsProps = {
  control: Control<ShiftDurationFormValues>;
  errors: FieldErrors<ShiftDurationFormValues>;
  setValue: UseFormSetValue<ShiftDurationFormValues>;
  trigger: UseFormTrigger<ShiftDurationFormValues>;
  watch: UseFormWatch<ShiftDurationFormValues>;
  onCancel: VoidFunction;
  defaultMinimumShiftDuration: number;
  defaultMaximumShiftDuration: number;
};

export function ShiftDurationFormItems({
  control,
  errors,
  setValue,
  trigger,
  watch,
  defaultMinimumShiftDuration,
  defaultMaximumShiftDuration,
}: ShiftDurationFormItemsProps) {
  const formValues = watch();

  const handleMinimumDefaultValueChange = useCallback(
    (checked: boolean) => {
      if (checked) {
        const defaultMinShiftValue = formatMinutesInFullTime(
          defaultMinimumShiftDuration,
        );
        setValue('minimum_shift_hours', String(defaultMinShiftValue.hours));
        setValue('minimum_shift_minutes', String(defaultMinShiftValue.minutes));
      }
    },
    [defaultMinimumShiftDuration, setValue],
  );

  const handleMaximumDefaultValueChange = useCallback(
    (checked: boolean) => {
      if (checked) {
        const defaultMaxShiftValue = formatMinutesInFullTime(
          defaultMaximumShiftDuration,
        );
        setValue('maximum_shift_hours', String(defaultMaxShiftValue.hours));
        setValue('maximum_shift_minutes', String(defaultMaxShiftValue.minutes));
      }
    },
    [defaultMaximumShiftDuration, setValue],
  );

  const handleMinimumHoursChange = useCallback(() => {
    setValue('minimum_shift_minutes', '0');
    trigger(['minimum_shift_hours', 'minimum_shift_minutes']);

    if (formValues.maximum_shift_hours && formValues.maximum_shift_minutes) {
      trigger(['maximum_shift_hours', 'maximum_shift_minutes']);
    }
  }, [
    trigger,
    setValue,
    formValues.maximum_shift_hours,
    formValues.maximum_shift_minutes,
  ]);

  const handleMinimumMinutesChange = useCallback(() => {
    trigger(['minimum_shift_hours', 'minimum_shift_minutes']);

    if (formValues.maximum_shift_hours && formValues.maximum_shift_minutes) {
      trigger(['maximum_shift_hours', 'maximum_shift_minutes']);
    }
  }, [
    trigger,
    formValues.maximum_shift_hours,
    formValues.maximum_shift_minutes,
  ]);

  const handleMaximumHoursChange = useCallback(() => {
    setValue('maximum_shift_minutes', '0');
    trigger(['maximum_shift_hours', 'maximum_shift_minutes']);

    if (formValues.minimum_shift_hours && formValues.minimum_shift_minutes) {
      trigger(['minimum_shift_hours', 'minimum_shift_minutes']);
    }
  }, [
    trigger,
    setValue,
    formValues.minimum_shift_hours,
    formValues.minimum_shift_minutes,
  ]);

  const handleMaximumMinutesChange = useCallback(() => {
    trigger(['maximum_shift_hours', 'maximum_shift_minutes']);

    if (formValues.minimum_shift_hours && formValues.minimum_shift_minutes) {
      trigger(['minimum_shift_hours', 'minimum_shift_minutes']);
    }
  }, [
    trigger,
    formValues.minimum_shift_hours,
    formValues.minimum_shift_minutes,
  ]);

  return (
    <>
      <div className="mb-3 flex items-center space-x-2">
        <Controller
          control={control}
          name="use_default_values_minimum_duration"
          render={({ field }) => (
            <>
              <Label htmlFor="use_default_values_minimum_duration">
                Use default values
              </Label>
              <Switch
                id="use_default_values_minimum_duration"
                checked={field.value}
                onCheckedChange={(checked) => {
                  field.onChange(checked);
                  handleMinimumDefaultValueChange(checked);
                }}
              />
            </>
          )}
        />
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="minimum_shift_hours">Minimum shift duration</Label>
          <div className="grid md:grid-cols-2 gap-x-4">
            <Select
              name="minimum_shift_hours"
              control={control}
              placeholder="Select hours"
              options={HOURS_OPTIONS}
              error={errors.minimum_shift_hours}
              isDisabled={formValues.use_default_values_minimum_duration}
              className="py-[11px]"
              isClearable={false}
              maxMenuHeight={90}
              onChange={handleMinimumHoursChange}
            />
            <Select
              name="minimum_shift_minutes"
              control={control}
              placeholder="Select minutes"
              options={MINUTES_OPTIONS}
              error={errors.minimum_shift_minutes}
              isDisabled={formValues.use_default_values_minimum_duration}
              className="py-[11px]"
              isClearable={false}
              maxMenuHeight={90}
              onChange={handleMinimumMinutesChange}
            />
          </div>
        </div>

        <div className="mb-3 flex items-center space-x-2">
          <Controller
            control={control}
            name="use_default_values_maximum_duration"
            render={({ field }) => (
              <>
                <Label htmlFor="use_default_values_maximum_duration">
                  Use default values
                </Label>
                <Switch
                  id="use_default_values_maximum_duration"
                  checked={field.value}
                  onCheckedChange={(checked) => {
                    field.onChange(checked);
                    handleMaximumDefaultValueChange(checked);
                  }}
                />
              </>
            )}
          />
        </div>

        <div>
          <Label htmlFor="maximum_shift_hours">Maximum shift duration</Label>
          <div className="grid md:grid-cols-2 gap-x-4">
            <Select
              name="maximum_shift_hours"
              control={control}
              placeholder="Select hours"
              options={HOURS_OPTIONS}
              error={errors.maximum_shift_hours}
              isDisabled={formValues.use_default_values_maximum_duration}
              className="py-[11px]"
              isClearable={false}
              maxMenuHeight={90}
              onChange={handleMaximumHoursChange}
              menuPlacement="auto"
            />
            <Select
              name="maximum_shift_minutes"
              control={control}
              placeholder="Select minutes"
              options={MINUTES_OPTIONS}
              error={errors.maximum_shift_minutes}
              isDisabled={formValues.use_default_values_maximum_duration}
              className="py-[11px]"
              isClearable={false}
              maxMenuHeight={90}
              onChange={handleMaximumMinutesChange}
              menuPlacement="auto"
            />
          </div>
        </div>
      </div>
    </>
  );
}
