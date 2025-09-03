import { COMPANY_REPOSITORY, USER_REPOSITORY } from '../../../constants';
import { Company, User } from '../../../shared/models';

export const userProviders = [
  {
    provide: USER_REPOSITORY,
    useValue: User,
  },
  {
    provide: COMPANY_REPOSITORY,
    useValue: Company,
  },
];
