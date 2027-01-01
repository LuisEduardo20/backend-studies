import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { CreateTransferDto } from './transfers.dto';
import { TransfersService } from './transfers.service';

@Controller('transfers')
@UseGuards(AuthGuard)
export class TransfersController {
  constructor(private readonly transfers: TransfersService) {}

  @Post()
  create(@Body() dto: CreateTransferDto) {
    return this.transfers.create(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.transfers.findOne(id);
  }

  @Post(':id/reversal')
  reverse(@Param('id') id: string) {
    return this.transfers.reverse(id);
  }
}
