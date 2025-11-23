export interface ISigninPayload {
  email: string;
  password: string;
}

export interface ISigninResponse {
  agent: ICurrentAgent;
  user: ICurrentUser;
  access_token: string;
  refresh_token: string;
}

export interface IUpdateTokenResponse {
  access_token: string;
  refresh_token: string;
  permissions: IPermission[];
}

interface ICurrentUser {
  id: number | null;
  email: string;
}

interface ICurrentAgent {
  full_name: string;
  permissions: IPermission[];
  id: number;
}

export interface IPermission {
  group: string;
  permission: string;
  modes: string[];
}
