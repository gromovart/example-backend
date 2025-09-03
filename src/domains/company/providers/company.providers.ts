import { COMPANY_REPOSITORY } from '../../../constants';
import { Company } from '../../../shared/models';

export const companyProviders = [
  {
    provide: COMPANY_REPOSITORY,
    useValue: Company,
  },
];
