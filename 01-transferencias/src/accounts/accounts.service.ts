import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AccountsService {
  constructor(private readonly prisma: PrismaService) {}

  findMine(ownerId: string) {
    return this.prisma.account.findMany({ where: { ownerId } });
  }

  async findOne(id: string) {
    const account = await this.prisma.account.findUnique({
      where: { id },
      include: { owner: true },
    });
    if (!account) throw new NotFoundException('Account not found');
    return account;
  }

  async statement(accountId: string, page: number, pageSize: number) {
    const total = await this.prisma.entry.count({ where: { accountId } });
    const entries = await this.prisma.entry.findMany({
      where: { accountId },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    const items = [];
    for (const entry of entries) {
      const transfer = entry.transferId
        ? await this.prisma.transfer.findUnique({ where: { id: entry.transferId } })
        : null;
      const counterpartyId =
        transfer?.fromAccountId === accountId ? transfer.toAccountId : transfer?.fromAccountId;
      const counterparty = counterpartyId
        ? await this.prisma.account.findUnique({
            where: { id: counterpartyId },
            include: { owner: true },
          })
        : null;
      items.push({
        id: entry.id,
        type: entry.type,
        amount: entry.amount,
        createdAt: entry.createdAt,
        description: transfer?.description ?? null,
        counterparty: counterparty?.owner.name ?? null,
      });
    }
    return { items, page, pageSize, total };
  }
}
