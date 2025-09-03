import { BadRequestException } from '@nestjs/common';

export class ApiKeyNotProvidedError extends BadRequestException {
  constructor() {
    super('API key not provided');
  }
}
