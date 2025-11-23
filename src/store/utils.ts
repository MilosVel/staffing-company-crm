import { clearAuthStore } from '@/store/auth/auth-store';
import { clearModalStore } from '@/store/modal/modal-store';
import { clearPermissionsStore } from '@/store/permissions/permissions-store';
import { clearTokenStore } from '@/store/token/token-store';
import { sessionStorageUtils } from '@/utils/session-storage';

export function clearStore() {
  clearAuthStore();
  clearTokenStore();
  clearPermissionsStore();
  clearModalStore();
  sessionStorageUtils.clear();
}
