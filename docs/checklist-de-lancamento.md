# Checklist de lançamento — E-SE?

Este documento separa o que já existe no MVP do que ainda precisa ser feito. Não marque uma obrigação legal como concluída apenas porque existe uma página com esse título.

## Implementado no MVP
- [x] Página de privacidade inicial com campos pendentes identificados.
- [x] Termos de uso iniciais.
- [x] Política de cookies e explicação do armazenamento local.
- [x] Aviso de cookies com aceitar/recusar e reabrir preferências.
- [x] Formulário de cenário com confirmação de armazenamento local.
- [x] Coleta mínima: sem conta, login, e-mail ou dados pessoais no formulário.
- [x] Nenhuma ferramenta de analytics carregada.
- [x] Central de feedback com formulários separados para bugs e sugestões (Issues do GitHub; relatos podem ser públicos).
- [x] Galeria de inspirações clicáveis e ilustrações SVG originais nas cartas.
- [x] Prévia ilustrativa da futura simulação de internet, identificada como recurso em desenvolvimento.
- [x] Aviso explícito de que a IA ainda está em desenvolvimento e não analisa hipóteses nesta versão.
- [x] Conteúdo do formulário salvo apenas no navegador.
- [x] Estrutura semântica, rótulos, texto alternativo para a ilustração abstrata, foco visível e navegação por teclado.
- [x] Layout responsivo e respeito a preferência de movimento reduzido.
- [x] Sem depoimentos ou avaliações fabricadas.
- [x] Ilustração principal criada em CSS/SVG; não usa fotos de terceiros.

## Pendente antes de abrir ao público
- [ ] Preencher controlador, contato, endereço e demais dados empresariais verdadeiros.
- [ ] Revisão jurídica das políticas, LGPD, direitos do consumidor e regras para público menor de idade.
- [ ] Definir idade/público, moderação e proteção se conteúdo comunitário for publicado.
- [ ] Fazer auditoria de contraste WCAG com ferramenta e correções por componente.
- [ ] Testar leitores de tela, teclado, zoom 200% e dispositivos móveis reais.
- [ ] Definir política de retenção, segurança, backup e resposta a incidentes se backend for criado.
- [ ] Hospedar fontes localmente ou documentar/revisar a conexão externa.
- [ ] Habilitar GitHub Pages em Settings → Pages → Source → GitHub Actions (a integração não tem permissão para criar o Pages automaticamente).\n- [ ] Executar novamente o workflow e confirmar deploy verde.\n- [ ] Registrar e configurar domínio com responsável legal maior de idade; confirmar disponibilidade e titularidade.
- [ ] Verificar domínio no GitHub, configurar DNS e habilitar HTTPS.
- [ ] Revisar cabeçalhos de segurança e página de contato real.
- [ ] Testar links, diálogos, formulário e persistência nos navegadores suportados.
- [ ] Se adicionar analytics, embeds, login ou pagamentos, atualizar consentimento, inventário de dados e políticas antes de ativar.
- [ ] Se vender algo, definir preços, cancelamento, suporte e reembolso conforme a lei aplicável.
- [ ] Definir licença do código e termos de uso de conteúdo enviado por usuários.

## Limitações conhecidas
- O link compartilhável contém os dados da história no próprio endereço; não incluir nomes reais, dados pessoais ou informações privadas.
- A instalação PWA e o cache offline dependem do suporte do navegador e de HTTPS; testar em Android e desktop.
- Votos não são globais: cada navegador mantém sua própria contagem local.
- Cenários criados não são publicados nem compartilhados.
- Não há backend, contas, moderação, pagamentos, analytics, painel administrativo, análise por IA, geração de imagens ou simulação real da internet.
- O feedback usa GitHub Issues e não deve receber dados pessoais; as publicações podem ser públicas.
- Os documentos legais são modelos e não garantem conformidade.

## Testes manuais mínimos
1. Abrir index.html e testar busca/filtros.
2. Abrir um cenário, escolher cada opção e fechar pelo X, Escape e clique fora.
3. Criar um cenário e recarregar a página.
4. Testar consentimento e reabrir preferências no rodapé.
5. Navegar usando apenas Tab, Shift+Tab, Enter e Espaço.
6. Testar largura móvel e zoom do navegador.
