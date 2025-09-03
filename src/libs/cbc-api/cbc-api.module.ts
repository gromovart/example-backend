import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { CbcApiService } from './cbc-api.service';

@Module({
  imports: [HttpModule],
  providers: [CbcApiService],
})
export class CbcApiModule {}
