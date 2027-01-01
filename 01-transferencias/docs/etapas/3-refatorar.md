# Etapa 3: Refatorar

**Objetivo:** isolar as regras de transferência do framework e do banco, sem mudar o comportamento.

## O que fazer
- Reorganizar só o módulo `transfers` em domínio, aplicação e adaptadores.
- Deixar `auth` e `accounts` em camadas simples.
- Criar um teste de arquitetura.
- Escrever o ADR `0002` sobre a escolha da arquitetura.

## Critérios de aceite
- [ ] Os testes de integração passam sem alteração.
- [ ] O domínio não importa `@nestjs/*`, `@prisma/client` nem `class-validator`, e um teste falha se isso mudar.
- [ ] As regras de negócio têm testes de unidade sem banco e sem mocks.
- [ ] O caso de uso controla a transação sem conhecer o Prisma.
- [ ] Um módulo não acessa as tabelas do outro sem passar por uma interface.

## Pesquise
`ports and adapters` · `dependency inversion` · `unit of work pattern` · `anemic domain model` · `value object money` · `dependency-cruiser` · `modular monolith`

## Responda
1. O que ficou mais difícil com essa arquitetura?
2. Por que não aplicar hexagonal em `accounts`?
3. Qual abstração você criou e depois percebeu que não precisava?
