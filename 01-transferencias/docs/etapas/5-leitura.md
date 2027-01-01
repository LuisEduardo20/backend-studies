# Etapa 5: Escalar a leitura

**Objetivo:** deixar o extrato rápido com 1 milhão de lançamentos, provando com medições.

## O que fazer
- Rodar `npm run db:seed` e `npm run db:seed:large`. Use a conta da Ana.
- Medir antes, corrigir o relato 8 e medir depois.
- Registrar os números e os planos em `docs/performance.md`.

## Critérios de aceite
- [ ] O número de consultas por página é constante.
- [ ] A página mais antiga responde em tempo parecido com a mais nova.
- [ ] O plano da consulta principal não varre a tabela inteira.
- [ ] Lançamentos com a mesma data não somem nem se repetem entre páginas.
- [ ] O tamanho da página tem limite.
- [ ] O documento mostra `EXPLAIN (ANALYZE, BUFFERS)` de antes e depois.

## Pesquise
`N+1 query` · `prisma query logging` · `keyset pagination` · `use the index luke` · `composite index column order` · `covering index` · `CREATE INDEX CONCURRENTLY`

## Responda
1. Qual é o custo do índice novo na escrita?
2. O que a tela perde ao trocar página por cursor?
3. Como criar esse índice em produção sem parar as transferências?
