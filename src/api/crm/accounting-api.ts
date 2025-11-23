import { BaseApi } from '@/api/base/base-api';

class AccountingApi extends BaseApi {
  constructor(url: string) {
    super(url);
  }

  public async generateInvoiceZip(date: string): Promise<Blob> {
    const api = this.getAxiosInstance();

    const { data } = await api.get<Blob>(
      `/invoice/?invoice_request_date=${date}`,
      {
        responseType: 'blob',
      },
    );

    return data;
  }

  public async generateInstantZip(date: string): Promise<Blob> {
    const api = this.getAxiosInstance();

    const { data } = await api.get<Blob>(
      `/instant/?instant_request_date=${date}`,
      {
        responseType: 'blob',
      },
    );

    return data;
  }

  public async generatePayrollZip(date: string): Promise<Blob> {
    const api = this.getAxiosInstance();

    const { data } = await api.get<Blob>(
      `/payroll/?payroll_request_date=${date}`,
      {
        responseType: 'blob',
      },
    );

    return data;
  }
}

export const accountingApi = new AccountingApi('/crm/accounting');
