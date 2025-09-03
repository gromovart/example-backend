import { UnprocessableEntityException } from '@nestjs/common';

export class UnprocessableEntityError extends UnprocessableEntityException {
  constructor() {
    super('Unprocessable entity');
  }
}
