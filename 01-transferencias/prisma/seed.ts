import 'dotenv/config';
import { PrismaClient, Role } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const users: { name: string; email: string; role: Role; number: string; balance: number }[] = [
  { name: 'Ana', email: 'ana@carteira.test', role: 'CUSTOMER', number: '0001', balance: 1000 },
  { name: 'Bruno', email: 'bruno@carteira.test', role: 'CUSTOMER', number: '0002', balance: 500 },
  { name: 'Admin', email: 'admin@carteira.test', role: 'ADMIN', number: '0003', balance: 0 },
];

async function main() {
  await prisma.$executeRaw`TRUNCATE "User", "Account", "Transfer", "Entry", "RefreshToken" CASCADE`;
  const passwordHash = await hash('senha-de-teste', 10);
  for (const { number, balance, ...user } of users) {
    const entries = balance ? { create: { type: 'CREDIT' as const, amount: balance } } : undefined;
    await prisma.user.create({
      data: { ...user, passwordHash, accounts: { create: { number, balance, entries } } },
    });
  }
  console.log('Seed ok: ana, bruno e admin @carteira.test');
}

main().finally(() => prisma.$disconnect());
