import { Module } from '@nestjs/common';
import { FraudService } from './fraud.service';
import { TransfersController } from './transfers.controller';
import { TransfersService } from './transfers.service';

@Module({ controllers: [TransfersController], providers: [TransfersService, FraudService] })
export class TransfersModule {}
