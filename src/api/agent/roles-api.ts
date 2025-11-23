import type { IPermission } from '@/api/agent/dto/auth-dto';
import type {
  IPermissionsModesResponse,
  IRole,
} from '@/api/agent/dto/roles-dto';
import { BaseApi } from '@/api/base/base-api';

class RolesApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async getRoles() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IRole[]>('');

    return data;
  }

  public async getRolePermissions(roleId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<IPermission[]>(`/${roleId}`);
    return data;
  }

  public async getPermissionsModes() {
    const api = this.getAxiosInstance();

    const { data } =
      await api.get<IPermissionsModesResponse[]>(`/permissions/modes`);

    return data;
  }
}

export const rolesApi = new RolesApi('/agent/roles');
