import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { execSync } from 'node:child_process';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { setupApp } from '../src/app.setup';
import { PrismaService } from '../src/prisma/prisma.service';

describe('smoke', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    execSync('npx prisma migrate deploy', { env: process.env, stdio: 'pipe' });
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    setupApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    await prisma.$executeRaw`TRUNCATE "User", "Account", "Transfer", "Entry", "RefreshToken" CASCADE`;
  });

  afterAll(() => app?.close());

  async function createUser(name: string) {
    const credentials = { email: `${name}@test.dev`, password: 'senha-de-teste' };
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ name, ...credentials })
      .expect(201);
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send(credentials)
      .expect(200);
    const auth = { Authorization: `Bearer ${login.body.accessToken}` };
    const accounts = await request(app.getHttpServer()).get('/accounts').set(auth).expect(200);
    return { auth, accountId: accounts.body[0].id as string };
  }

  it('transfere entre duas contas e mostra no extrato', async () => {
    const ana = await createUser('ana');
    const bruno = await createUser('bruno');
    await prisma.account.update({ where: { id: ana.accountId }, data: { balance: 100 } });

    await request(app.getHttpServer())
      .post('/transfers')
      .set(ana.auth)
      .send({ fromAccountId: ana.accountId, toAccountId: bruno.accountId, amount: 30 })
      .expect(201);

    const statement = await request(app.getHttpServer())
      .get(`/accounts/${bruno.accountId}/statement`)
      .set(bruno.auth)
      .expect(200);
    expect(statement.body.items).toMatchObject([
      { type: 'CREDIT', amount: 30, counterparty: 'ana' },
    ]);

    const [from] = await prisma.account.findMany({ where: { id: ana.accountId } });
    expect(from.balance).toBe(70);
  });
});
