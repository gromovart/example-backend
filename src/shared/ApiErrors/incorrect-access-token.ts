import { ForbiddenException } from '@nestjs/common';

export class IncorrectAccessTokenError extends ForbiddenException {
  constructor() {
    super('Access token is incorrect');
  }
}
