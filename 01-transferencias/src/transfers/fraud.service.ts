import { Injectable } from '@nestjs/common';
import { setTimeout as sleep } from 'node:timers/promises';

/** Simula a API externa de antifraude, incluindo a latência de rede. */
@Injectable()
export class FraudService {
  async isSuspicious(amount: number): Promise<boolean> {
    await sleep(80);
    return amount > 50_000;
  }
}
