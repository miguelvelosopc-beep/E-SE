# Arquitetura do MVP

## Visão geral
O E-SE? é uma aplicação estática, sem servidor. A interface é renderizada por HTML, estilizada por CSS e controlada por JavaScript sem dependências de runtime.

## Dados
- Cenários iniciais: array estático em app.js.
- Cenários do visitante: localStorage sob a chave ese-custom.
- Escolhas: contadores locais sob chaves ese-votes-*.
- Preferência de cookies: ese-cookie-choice.

Nenhum desses dados é transmitido a um servidor. Limpar dados do site apaga o conteúdo salvo localmente.

## Limites e próximos passos
Para colaboração real, votos globais, contas ou sincronização será necessário backend, autenticação e controles de segurança. Antes de implementar, definir esquema de dados, autorização, moderação, rate limiting, proteção contra spam, backups, retenção e direitos dos titulares.

Não guardar segredos, tokens privados ou credenciais no frontend. Nunca confiar em validação feita apenas no navegador.
