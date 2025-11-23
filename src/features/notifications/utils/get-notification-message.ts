import type { IShiftPendingRequestWithOutlet } from '@/api/crm/dto/client-dto';
import { REQUEST_TYPE } from '@/shared/constants';

export const getNotificationMessage = (
  notification: IShiftPendingRequestWithOutlet,
) => {
  switch (notification.type) {
    case REQUEST_TYPE.CANCEL_SHIFT:
      return `${notification?.outlet?.name} requested shift cancelation`;
    case REQUEST_TYPE.DELETE_SHIFT:
      return `${notification?.outlet?.name} requested shift deletion`;
    default:
      return `${notification?.outlet?.name} has a new ${notification.type.replaceAll('_', ' ').toLowerCase()} request`;
  }
};
