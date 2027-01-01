# Estudos: de full stack a pleno com o fluxo completo

Repositório de projetos práticos para desenvolver o que se espera de um dev pleno full stack em empresas grandes: construir, testar, proteger, entregar e operar um sistema.

## Como funciona

Cada projeto é um sistema que já roda, com problemas plantados e um contexto de negócio.

1. Ler os relatos e os critérios de aceite da etapa.
2. Pesquisar, reproduzir o problema com um teste e corrigir manualmente.
3. Registrar as decisões de arquitetura em ADRs.
4. Abrir um PR e pedir revisão antes de avançar.

Não há gabarito. As dicas são separadas em três níveis e só devem ser abertas quando travar.

## Projetos

| # | Projeto | Foco | Situação |
|---|---|---|---|
| 01 | [API de transferências](01-transferencias/) | Concorrência, transações, idempotência, hexagonal, segurança, performance e contratos | Disponível |
| 02 | Entrega | Docker, pipeline de CI/CD, AWS e Terraform | Planejado |
| 03 | Sistemas distribuídos | Mensageria, cache, resiliência e consistência entre serviços | Planejado |
| 04 | Operação | Logs, métricas, tracing, SLO, testes de carga e incidentes | Planejado |
| 05 | Front-end em escala | Acessibilidade, Core Web Vitals e arquitetura | Planejado |
| 06 | IA em produção | Evals, custo, segurança e RAG | Planejado |

Os projetos planejados são uma proposta de roteiro e podem mudar conforme os anteriores forem concluídos. Os projetos 02 a 04 pretendem evoluir a API do projeto 01.

## Stacks

- **Back-end:** NestJS como principal, com Spring Boot (Java) e ASP.NET Core (C#) nas partes em que a comparação ensina algo novo. No projeto 01, isso vale para as etapas 1 e 2.
- **Front-end:** React com Next.js, Vue e Angular.

## O que é esperado alcançar

- Levar uma funcionalidade do requisito até a produção, sabendo monitorá-la.
- Escrever testes que reproduzem falhas reais, inclusive de concorrência.
- Modelar dados e justificar transações, índices e consistência.
- Aplicar arquitetura quando ela resolve um problema, e explicar o custo.
- Identificar e corrigir falhas de segurança comuns.
- Montar pipeline, infraestrutura e observabilidade.
- Defender decisões técnicas por escrito e em revisão.

## Fluxo de trabalho

- Uma branch por etapa, com PR para a `main`.
- Todo bug corrigido vem com um teste que falhava antes.
- Cada projeto tem seu próprio README com instruções para rodar.
