import { ERoles } from '../../../shared/interfaces/role.types';

export class CreateAdminDto {
  email: string;
  name: string;
  role: ERoles;
  password: string;
  companyId?: string;
}
