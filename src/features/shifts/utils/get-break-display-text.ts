import { SHIFT_STATE } from '@/features/shifts/config';
import { BREAK_TYPE } from '@/shared/constants';
import { formatFixedBreak } from '@/shared/utils';
import { convertUppercaseToCapitalize } from '@/utils/common';
import { formatMinutesInFullTime } from '@/utils/format-time';

export function getBreakDisplayText(shift: {
  status: string;
  break_type: string;
  break_duration_in_minutes: number;
  break_after_work_period_in_minutes: number;
  total_break_in_minutes: number | null;
}): string {
  if (shift.status === SHIFT_STATE.COMPLETED) {
    if (shift.total_break_in_minutes) {
      return formatMinutesInFullTime(shift.total_break_in_minutes).fullTime;
    }

    return 'Break is not used';
  }

  if (shift.break_type === BREAK_TYPE.FIXED) {
    return formatFixedBreak(
      shift.break_duration_in_minutes,
      shift.break_after_work_period_in_minutes,
    );
  }

  return `${convertUppercaseToCapitalize(shift.break_type)} break`;
}
