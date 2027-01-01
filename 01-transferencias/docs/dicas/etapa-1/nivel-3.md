# Etapa 1, dica nível 3

- Suba o contêiner no `globalSetup` ou no `beforeAll`, defina `DATABASE_URL` antes de criar o módulo do Nest e aplique as migrations.
- Use `Promise.all` com várias requisições para o relato 1.
- Confira invariantes: soma dos saldos, saldo mínimo e saldo igual à soma dos lançamentos.
- Teste também valores e combinações de contas incomuns, e a mesma operação de estorno repetida.
