import { getShiftCardStyle } from '@/features/shifts/utils/get-shift-status';

export function getShiftChartColor(shiftState: string): string {
  const style = getShiftCardStyle(shiftState);

  const match = style.text.match(/text-\[oklch\(var\((--shift-[^)]+)\)\)\]/);

  if (match && match[1]) {
    return `oklch(var(${match[1]}))`;
  }

  return 'oklch(var(--shift-draft-text))';
}
