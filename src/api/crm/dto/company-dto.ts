export interface ICompany {
  id: number;
  name: string;
  logo_url: string;
}

export interface ICreateCompanyPayload {
  name: string;
}

export interface ICreateCompanyResponse {
  id: number;
  name: string;
}
