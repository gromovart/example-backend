import * as winston from 'winston';
import { format } from 'winston';

const transformFunction = format((info) => ({
  ...info,
  service: 'Wallert',
  type: info.type ?? 'internal',
}));

export const customLogFieldsFormat: winston.Logform.Format = transformFunction(
  {}
);
