import { API_KEY_REPOSITORY } from '../../../constants';
import { ApiKey } from '../../../shared/models';

export const apiKeyProviders = [
  {
    provide: API_KEY_REPOSITORY,
    useValue: ApiKey,
  },
];
