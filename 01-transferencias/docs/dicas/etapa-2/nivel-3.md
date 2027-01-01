# Etapa 2, dica nível 3

- Consulte o antifraude antes de abrir a transação e valide o saldo de novo dentro dela.
- Compare bloqueio pessimista em ordem fixa de id com atualização condicional (`WHERE balance >= valor`).
- Guarde a chave de idempotência com restrição única por usuário, junto de um hash do conteúdo e da resposta, na mesma transação.
- Use centavos inteiros ou decimal exato, com `CHECK` no banco.
- No estorno, mude o status de forma condicional antes de mover o dinheiro.
