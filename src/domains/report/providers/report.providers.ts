import {
  API_TOKE_GUARD,
  REPORT_PROVIDERS,
  REQUEST_PROVIDERS,
} from '../../../constants';
import { Report, Request } from '../../../shared/models';
import { ApiKeyGuard } from '../../../guards/api-key.guard';

export const reportProviders = [
  {
    provide: REPORT_PROVIDERS,
    useValue: Report,
  },
  {
    provide: REQUEST_PROVIDERS,
    useValue: Request,
  },
  {
    provide: API_TOKE_GUARD,
    useClass: ApiKeyGuard,
  },
];
