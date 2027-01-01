# Etapa 1: Diagnosticar

**Objetivo:** transformar relatos vagos em testes que falham, antes de corrigir qualquer coisa.

## O que fazer
- Trocar o banco de teste fixo por um PostgreSQL descartável com Testcontainers.
- Reproduzir os relatos 1 a 5 com testes de integração.
- Registrar em `docs/diagnostico.md`: relato, causa, evidência e gravidade.

## Critérios de aceite
- [ ] `npm test` funciona sem `npm run db:up`.
- [ ] Cada relato de 1 a 5 tem um teste que falha pelo motivo certo.
- [ ] O teste de concorrência falha sempre, não às vezes.
- [ ] Os testes não dependem da ordem de execução.

## Pesquise
`testcontainers node postgresql` · `race condition lost update` · `test isolation database` · `flaky tests` · `testing trophy`

## Responda
1. Por que mockar o Prisma esconderia esses bugs?
2. O que você testaria em unidade aqui, e o que não?
3. Como provar que um teste falha pelo motivo certo?
