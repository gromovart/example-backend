import { ForbiddenException } from '@nestjs/common';

export class AccessTokenNotProvidedError extends ForbiddenException {
  constructor() {
    super('Access token not provided');
  }
}
