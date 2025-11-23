export function checkIsShiftStatusAllowed(
  currentStatus: string,
  allowedStates: readonly string[],
) {
  return allowedStates.includes(currentStatus);
}
