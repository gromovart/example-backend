import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { RequestCreatedEvent } from '../events/request-created.event';
import { CreateReportDto } from '../dto/create-report.dto';
import { Inject } from '@nestjs/common';
import { REPORT_PROVIDERS } from '../../../constants';
import { Report } from '../../../shared/models';
import { ECbcStatuses } from '../../../shared/interfaces/cbc-lib.types';

export class ReportService {
  constructor(
    private readonly eventEmitter: EventEmitter2,
    @Inject(REPORT_PROVIDERS) private readonly reportRepository: typeof Report
  ) {}

  @OnEvent(RequestCreatedEvent.name)
  public handle() {}

  public async createReport(createReportDto: CreateReportDto) {
    const { data, userId, requestId } = createReportDto;
    return this.reportRepository.create(
      {
        data,
        user_id: userId,
        request_id: requestId,
      },
      {
        returning: ['id'],
      }
    );
  }

  public async updateReports(reportsArray: Array<any>): Promise<void> {
    for (const report of reportsArray) {
      await this.reportRepository.update(
        {
          data: { ...report },
        },
        {
          where: {
            data: {
              status: ECbcStatuses.PENDING, // ToDo: need more testing about other statuses like update
              id: report.id,
            },
          },
        }
      );
    }
  }
}
