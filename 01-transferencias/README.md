# Projeto 1: API de transferências

Você entrou no time de uma carteira digital. A API funciona na demo, mas produção acumula reclamações. Sua missão é diagnosticar, corrigir e refatorar, como faria em uma empresa grande.

## Relatos de produção

1. "Um cliente fez várias transferências ao mesmo tempo e enviou mais dinheiro do que tinha."
2. "Apertei transferir, deu erro de rede, tentei de novo e o dinheiro saiu duas vezes."
3. "O dinheiro saiu da minha conta e não chegou em lugar nenhum."
4. "Os centavos não batem no fechamento do mês."
5. "Uma cliente recebeu mais dinheiro de volta do que enviou."
6. "Consegui ver informações de uma conta que não é minha."
7. "Saí do aplicativo, mas a sessão antiga continuou funcionando."
8. "Meu extrato demora demais, principalmente nas páginas antigas."
9. "O aplicativo só recebe erro 500 e não sabe o que mostrar."

A lista não é completa. Há problemas que ninguém relatou ainda.

## Como rodar

Requisitos: Node 22 ou mais novo e Docker.

```bash
npm install
cp .env.example .env
npm run db:up
npx prisma generate
npm run db:migrate
npm run db:seed
npm run start:dev
```

Usuários do seed: `ana@carteira.test`, `bruno@carteira.test` e `admin@carteira.test`. A senha de desenvolvimento está em `prisma/seed.ts`.

- `npm test`: roda o teste base no banco `wallet_test`.
- `npm run db:seed:large`: soma 1 milhão de lançamentos (etapa 5). Rode `db:seed` antes.
- `npm run db:seed`: apaga os dados e recomeça.

## Rotas

| Método | Rota | Uso |
|---|---|---|
| POST | `/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout` | Sessão |
| GET | `/accounts` | Minhas contas |
| GET | `/accounts/:id` | Detalhe da conta |
| GET | `/accounts/:id/statement?page=1&pageSize=20` | Extrato |
| POST | `/transfers` | Transferir |
| GET | `/transfers/:id` | Detalhe da transferência |
| POST | `/transfers/:id/reversal` | Estorno, só para admin |

## Etapas

1. [Diagnosticar](docs/etapas/1-diagnosticar.md)
2. [Corrigir o dinheiro](docs/etapas/2-dinheiro.md)
3. [Refatorar](docs/etapas/3-refatorar.md)
4. [Proteger](docs/etapas/4-proteger.md)
5. [Escalar a leitura](docs/etapas/5-leitura.md)
6. [Fechar o contrato](docs/etapas/6-contrato.md)

## Regras do jogo

- Crie um repositório Git e use uma branch por etapa, com um PR contando o que mudou e por quê.
- Todo bug corrigido precisa de um teste que falhava antes.
- `src/transfers/fraud.service.ts` simula uma API externa. Você pode mudar quem o chama e quando, mas não a latência.
- Travou por mais de 40 minutos? Abra uma dica por vez em `docs/dicas/etapa-N/`. O nível 1 orienta, o 2 aponta onde olhar e o 3 descreve o caminho.
- Achou algo que pertence a outra etapa? Anote e siga.
- Ao terminar uma etapa, peça a revisão.
