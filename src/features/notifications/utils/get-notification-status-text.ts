import { pluralize } from '@/utils/common';

export const getNotificationStatusText = (count: number) => {
  if (count === 0) {
    return 'No new notifications';
  }

  return `${count} ${pluralize(count, 'notification')}`;
};
