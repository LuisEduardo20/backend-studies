# Desenho do projeto

**Objetivo:** praticar os gaps de back-end e dados corrigindo um sistema existente, sem receber a resposta pronta.

**Arquitetura de chegada:** monólito modular (`auth`, `accounts`, `transfers`), com hexagonal só em `transfers`, onde há regra de negócio relevante. O domínio não importa framework nem ORM, e um teste confere isso.

**Fora do escopo:** microsserviços, CQRS, Kafka, Redis e nuvem.

**Alternativas descartadas:** entregar já em hexagonal (tira a prática da decisão), começar do zero (não treina código existente) e repetir as 6 etapas em 3 stacks (repetição demais).

**Stacks:** NestJS faz as 6 etapas. Spring Boot e ASP.NET Core vêm depois da etapa 2 e cobrem só as etapas 1 e 2.
