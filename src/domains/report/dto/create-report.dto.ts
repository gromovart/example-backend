export class CreateReportDto {
  data: any; // JSONB
  userId: string;
  requestId: string;
  traceId?: string;
}
