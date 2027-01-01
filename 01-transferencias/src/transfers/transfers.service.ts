import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { FraudService } from './fraud.service';
import { CreateTransferDto } from './transfers.dto';

@Injectable()
export class TransfersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly fraud: FraudService,
  ) {}

  async create(dto: CreateTransferDto) {
    const from = await this.prisma.account.findUnique({ where: { id: dto.fromAccountId } });
    if (!from) throw new NotFoundException('Source account not found');
    if (from.balance < dto.amount) throw new Error('Insufficient funds');
    if (await this.fraud.isSuspicious(dto.amount)) throw new Error('Transfer blocked');

    return this.move(from.id, from.balance, dto.toAccountId, dto.amount, dto.description);
  }

  async findOne(id: string) {
    const transfer = await this.prisma.transfer.findUnique({
      where: { id },
      include: { entries: true },
    });
    if (!transfer) throw new NotFoundException('Transfer not found');
    return transfer;
  }

  async reverse(id: string) {
    const transfer = await this.findOne(id);
    const from = await this.prisma.account.findUniqueOrThrow({
      where: { id: transfer.toAccountId },
    });
    const reversal = await this.move(
      from.id,
      from.balance,
      transfer.fromAccountId,
      transfer.amount,
      `Reversal of ${transfer.id}`,
    );
    await this.prisma.transfer.update({ where: { id }, data: { status: 'REVERSED' } });
    return reversal;
  }

  private async move(
    fromId: string,
    fromBalance: number,
    toId: string,
    amount: number,
    description?: string,
  ) {
    await this.prisma.account.update({
      where: { id: fromId },
      data: { balance: fromBalance - amount },
    });

    const target = await this.prisma.account.findUnique({ where: { id: toId } });
    if (!target) throw new NotFoundException('Target account not found');
    await this.prisma.account.update({
      where: { id: toId },
      data: { balance: target.balance + amount },
    });

    return this.prisma.transfer.create({
      data: {
        fromAccountId: fromId,
        toAccountId: toId,
        amount,
        description,
        entries: {
          create: [
            { accountId: fromId, type: 'DEBIT', amount },
            { accountId: toId, type: 'CREDIT', amount },
          ],
        },
      },
    });
  }
}
