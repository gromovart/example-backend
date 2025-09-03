export type TRoles = 'user' | 'admin' | 'superadmin';

export interface UserRoleRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role_id: TRoles;
}

export enum ERoles {
  SUPERADMIN = 'superadmin',
  ADMIN = 'admin',
  USER = 'user',
}
