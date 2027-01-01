# Etapa 2: Corrigir o dinheiro

**Objetivo:** garantir que nenhum dinheiro seja criado, perdido ou movido duas vezes.

## O que fazer
- Corrigir os relatos 1 a 5.
- Escrever o ADR `0001` sobre a estratégia de concorrência.
- Se mudar o schema, criar uma migration que preserve os dados existentes.

## Critérios de aceite
- [ ] Todos os testes da etapa 1 passam.
- [ ] 50 transferências simultâneas nunca enviam mais do que a conta tinha nem deixam saldo negativo, e o saldo total do sistema não muda.
- [ ] Transferências cruzadas simultâneas (A para B e B para A) terminam sem travar.
- [ ] Repetir a mesma requisição, em sequência ou ao mesmo tempo, move o dinheiro uma vez e devolve a mesma resposta.
- [ ] A mesma chave com um conteúdo diferente é recusada.
- [ ] Uma falha no meio da operação não deixa rastro.
- [ ] Para toda conta, o saldo é igual à soma dos lançamentos.
- [ ] A chamada ao antifraude não segura conexão nem lock do banco.

## Pesquise
`ACID` · `postgres transaction isolation levels` · `SELECT FOR UPDATE` · `optimistic vs pessimistic locking` · `deadlock lock ordering` · `idempotency key API` · `money floating point` · `CHECK constraint` · `expand and contract migration`

## Responda
1. Por que colocar tudo em uma transação pode não bastar no nível de isolamento padrão?
2. O que sua solução faz com 1.000 transferências por segundo na mesma conta?
3. Quais regras devem existir também no banco, e não só no código?
4. Por quanto tempo guardar uma chave de idempotência?

Ao terminar, peça a revisão. É aqui que entram as versões em Java e C#.
