# Etapa 4, dica nível 3

- Inclua o dono na consulta ou confira no caso de uso, e crie um guard de papéis para o estorno.
- Ative `whitelist` no `ValidationPipe` e monte objetos de resposta explícitos.
- Guarde só o hash do refresh token, com família, expiração e data de uso, e revogue a família em caso de reutilização.
- Diferencie os tipos de token, encurte a validade do access token e valide as variáveis de ambiente na inicialização.
- Unifique a resposta do login e use `@nestjs/throttler`.
