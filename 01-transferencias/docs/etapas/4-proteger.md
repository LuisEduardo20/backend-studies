# Etapa 4: Proteger

**Objetivo:** garantir que cada pessoa só faça o que pode, e que uma sessão possa ser encerrada.

## O que fazer
- Corrigir os relatos 6 e 7.
- Revisar todas as rotas com o OWASP API Security Top 10 ao lado.
- Montar uma matriz de permissões: rota por papel.

## Critérios de aceite
- [ ] Nenhuma pessoa lê ou movimenta conta alheia, com teste para cada rota.
- [ ] Só admin faz estorno.
- [ ] Nenhuma resposta expõe dados internos ou pessoais desnecessários.
- [ ] O cadastro ignora ou recusa campos que o cliente não deveria enviar.
- [ ] O refresh token é trocado a cada uso, e reutilizar um antigo derruba a sessão.
- [ ] Depois do logout, a sessão não se renova.
- [ ] A API não sobe sem os segredos configurados.
- [ ] O login não revela quais e-mails existem e limita tentativas.

## Pesquise
`OWASP API Security Top 10` · `BOLA IDOR` · `mass assignment` · `refresh token rotation reuse detection` · `JWT best practices RFC 8725` · `nestjs guards roles` · `user enumeration` · `fail fast configuration`

## Responda
1. Conta alheia deve devolver 403 ou 404? Por quê?
2. O que acontece com um access token ainda válido depois do logout?
3. Onde fica a checagem de dono: guard, caso de uso ou consulta?
