# Etapa 3, dica nível 3

- Domínio: `Money`, a transferência e seus erros.
- Aplicação: um caso de uso para transferir e outro para estornar, com as interfaces de que precisam.
- Adaptadores: controller, repositório Prisma e cliente do antifraude.
- Para a transação, uma porta com `run(callback)` que entrega os repositórios já ligados a ela.
- Registre as portas com tokens de injeção do Nest e use `dependency-cruiser` ou um teste simples de imports.
