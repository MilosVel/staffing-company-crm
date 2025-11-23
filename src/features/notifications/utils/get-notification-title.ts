import { REQUEST_TYPE } from '@/shared/constants';
import { convertUppercaseToCapitalize } from '@/utils/common';

export const getNotificationTitle = (type: string) => {
  switch (type) {
    case REQUEST_TYPE.CANCEL_SHIFT:
      return 'Approve assigned shift cancelation';
    case REQUEST_TYPE.DELETE_SHIFT:
      return 'Approve open shift removal';
    default:
      return convertUppercaseToCapitalize(type.replaceAll('_', ' '));
  }
};
