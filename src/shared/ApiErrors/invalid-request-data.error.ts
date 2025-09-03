import { BadRequestException } from '@nestjs/common';

export class InvalidRequestDataError extends BadRequestException {
  constructor(message?: string) {
    const defaultMessage = 'Invalid request data';
    super(message ?? defaultMessage);
  }
}
