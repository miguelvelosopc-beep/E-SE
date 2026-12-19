# Arquitetura do MVP

## Visão geral
O E-SE? é uma aplicação estática, sem servidor. A interface é renderizada por HTML, estilizada por CSS e controlada por JavaScript sem dependências de runtime.

## Dados
- Cenários iniciais: array estático em app.js.
- Cenários do visitante: localStorage sob a chave ese-custom.
- Escolhas: contadores locais sob chaves ese-votes-*.
- Preferência de cookies: ese-cookie-choice.

Nenhum desses dados é transmitido a um servidor. Limpar dados do site apaga o conteúdo salvo localmente.

## Feedback
A interface abre formulários do GitHub Issues para relato de bugs e sugestões. O conteúdo enviado pode ficar público no repositório; a interface alerta para não enviar dados pessoais. Isso depende do serviço do GitHub e não é um formulário privado do E-SE.

## IA — etapa futura
A análise de hipóteses por IA ainda não está implementada. A arquitetura futura deve usar uma função de backend para receber a hipótese, validar tamanho e conteúdo, aplicar limites de uso e chamar um provedor de IA. A chave do provedor deve ficar em segredo no servidor, nunca no JavaScript público. A resposta estruturada pode conter resumo do cenário, premissas, consequências plausíveis, incertezas e escolhas seguintes. Não prometer precisão histórica/científica: cenários alternativos são especulativos.

## Limites e próximos passos
Para colaboração real, votos globais, contas ou sincronização será necessário backend, autenticação e controles de segurança. Antes de implementar, definir esquema de dados, autorização, moderação, rate limiting, proteção contra spam, backups, retenção e direitos dos titulares.

Não guardar segredos, tokens privados ou credenciais no frontend. Nunca confiar em validação feita apenas no navegador.
