# Etapa 6: Fechar o contrato

**Objetivo:** permitir que outro time integre com a API sem falar com você.

## O que fazer
- Corrigir o relato 9 com um formato único de erro.
- Publicar a documentação OpenAPI.
- Definir a política de versionamento.

## Critérios de aceite
- [ ] Todo erro usa o mesmo formato, com um código estável que o cliente possa tratar.
- [ ] Erros de negócio não devolvem 500, e um 500 não vaza detalhes internos.
- [ ] A tradução de erro de domínio para HTTP fica fora do domínio.
- [ ] A OpenAPI cobre todas as rotas, erros, autenticação e a chave de idempotência.
- [ ] Um teste ou script acusa mudança que quebra o contrato.
- [ ] Cada requisição tem um identificador, presente na resposta e no log.

## Pesquise
`RFC 9457 problem details` · `nestjs exception filters` · `nestjs swagger` · `API versioning strategies` · `openapi breaking change detection` · `correlation id`

## Responda
1. Saldo insuficiente é 400, 409 ou 422? Defenda.
2. Que mudanças quebram quem já usa a API?
3. Quando vale criar a `v2`?
