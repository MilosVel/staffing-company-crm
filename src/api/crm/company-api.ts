import { BaseApi } from '@/api/base/base-api';
import type {
  ICompany,
  ICreateCompanyPayload,
  ICreateCompanyResponse,
} from '@/api/crm/dto/company-dto';

class CompanyApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async createCompany({ name }: ICreateCompanyPayload) {
    const api = this.getAxiosInstance();

    const { data } = await api.post<ICreateCompanyResponse>('/', {
      name,
    });

    return data;
  }

  public async getCompanyList() {
    const api = this.getAxiosInstance();

    const { data } = await api.get<ICompany[]>('/');

    return data;
  }

  public async getCompanyLogoUploadUrl(companyId: number) {
    const api = this.getAxiosInstance();

    const { data } = await api.get<string>(
      `/logo_auth/?company_id=${companyId}`,
    );

    return data;
  }
}

export const companyApi = new CompanyApi('/crm/company');
