import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const TRANSFERS = 500_000;

/** Cria 500 mil transferências (1 milhão de lançamentos) da conta da Ana para 200 clientes. */
async function main() {
  const ana = await prisma.account.findUnique({ where: { number: '0001' } });
  if (!ana) throw new Error('Rode npm run db:seed antes.');
  if (await prisma.account.findUnique({ where: { number: 'L1' } })) {
    throw new Error('Carga já aplicada. Rode npm run db:seed para recomeçar.');
  }

  await prisma.$transaction(
    async (tx) => {
      await tx.$executeRaw`
        INSERT INTO "User" (id, name, email, "passwordHash")
        SELECT gen_random_uuid()::text, 'Cliente ' || n, 'cliente' || n || '@carteira.test', 'x'
        FROM generate_series(1, 200) n`;
      await tx.$executeRaw`
        INSERT INTO "Account" (id, number, "ownerId")
        SELECT gen_random_uuid()::text, 'L' || substring(name from 9), id
        FROM "User" WHERE name LIKE 'Cliente %'`;
      await tx.$executeRaw`
        INSERT INTO "Entry" (id, "accountId", type, amount, "createdAt")
        VALUES (gen_random_uuid()::text, ${ana.id}, 'CREDIT', ${TRANSFERS}, now() - interval '3 years')`;
      await tx.$executeRaw`
        INSERT INTO "Transfer" (id, "fromAccountId", "toAccountId", amount, description, "createdAt")
        SELECT gen_random_uuid()::text, ${ana.id}, a.id, 1, 'Carga ' || n,
               date_trunc('minute', now() - n * interval '20 seconds')
        FROM generate_series(1, ${TRANSFERS}::int) n
        JOIN "Account" a ON a.number = 'L' || (n % 200 + 1)`;
      await tx.$executeRaw`
        INSERT INTO "Entry" (id, "accountId", "transferId", type, amount, "createdAt")
        SELECT gen_random_uuid()::text, "fromAccountId", id, 'DEBIT'::"EntryType", amount, "createdAt"
        FROM "Transfer" WHERE description LIKE 'Carga %'
        UNION ALL
        SELECT gen_random_uuid()::text, "toAccountId", id, 'CREDIT'::"EntryType", amount, "createdAt"
        FROM "Transfer" WHERE description LIKE 'Carga %'`;
      await tx.$executeRaw`
        UPDATE "Account" a SET balance = a.balance + t.total
        FROM (SELECT "toAccountId" id, sum(amount) total FROM "Transfer"
              WHERE description LIKE 'Carga %' GROUP BY 1) t
        WHERE a.id = t.id`;
    },
    { timeout: 300_000 },
  );
  await prisma.$executeRaw`ANALYZE`;
  console.log(`Carga ok: ${await prisma.entry.count()} lançamentos`);
}

main().finally(() => prisma.$disconnect());
