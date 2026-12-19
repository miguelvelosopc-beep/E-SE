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
A análise de hipóteses por IA, a geração de imagens e a simulação de internet ainda não estão implementadas. As ilustrações SVG existentes são artes estáticas criadas para a interface, não imagens geradas pela IA. A arquitetura futura deve usar uma função de backend para receber a hipótese, validar tamanho e conteúdo, aplicar limites de uso e chamar um provedor de IA. A chave do provedor deve ficar em segredo no servidor, nunca no JavaScript público. A resposta estruturada pode conter resumo do cenário, premissas, consequências plausíveis, incertezas, escolhas seguintes e um panorama de como a internet reagiria. Essa simulação deve ser claramente identificada como ficção, com posts, manchetes, comentários e tendências inventados — nunca apresentados como publicações reais. Um endpoint separado de geração de imagem deve receber uma descrição visual derivada do cenário e devolver uma imagem com URL temporária/armazenamento controlado. Não prometer precisão histórica/científica: cenários alternativos são especulativos.

## Limites e próximos passos
Para colaboração real, votos globais, contas ou sincronização será necessário backend, autenticação e controles de segurança. Antes de implementar, definir esquema de dados, autorização, moderação, rate limiting, proteção contra spam, backups, retenção e direitos dos titulares.

Não guardar segredos, tokens privados ou credenciais no frontend. Nunca confiar em validação feita apenas no navegador.


## Contrato sugerido para a futura API

- `POST /api/world`: recebe `{ hypothesis, context }`; devolve `{ title, summary, assumptions, consequences, choices, internetSimulation }`.
- `POST /api/image`: recebe `{ worldDescription, visualStyle }`; devolve `{ imageUrl, altText }`.
- O servidor deve validar tamanho, limitar requisições, aplicar moderação, não registrar conteúdo pessoal desnecessário e manter chaves do provedor em variáveis secretas.
- A simulação de internet deve usar nomes de contas fictícios e avisos visíveis de que os posts são inventados. Não imitar pessoas reais nem criar notícias falsas atribuídas a veículos existentes.
- A interface deve oferecer texto alternativo, estado de carregamento, erro recuperável e opção de continuar sem imagem.
- O GitHub Pages atual hospeda apenas arquivos estáticos. Para habilitar estes endpoints, será necessário hospedar a API separadamente (por exemplo, serviço serverless), revisar custos e configurar limites antes de abrir ao público.
