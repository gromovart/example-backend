import { TRoles } from './role.types';

export interface UserCreateData {
  email: string;
  password_hash: string;
  role_id: TRoles;
}

export interface UserRecord extends UserCreateData {
  id: string;
}
