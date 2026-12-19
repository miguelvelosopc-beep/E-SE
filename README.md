# E-SE? — E se o mundo tivesse escolhido diferente?

Plataforma interativa de cenários hipotéticos. Leia uma situação, escolha um caminho e descubra uma consequência possível.

## Estado atual
Primeira versão frontend (MVP) em HTML, CSS e JavaScript puro. Funciona sem conta e sem backend. As escolhas e votos de cenários ficam no navegador. Histórias podem ser compartilhadas por links que transportam os dados codificados na própria URL; não há banco de dados ou sincronização de contas.

## Executar localmente
Abra `index.html` no navegador. Para desenvolvimento, também pode usar qualquer servidor estático.

## Funcionalidades
- Cenário em destaque e catálogo por categoria, com ilustrações SVG originais.
- Galeria de ideias clicáveis para preencher o criador de cenários.
- Prévia visual da futura simulação de internet alternativa.
- Narrativas com escolhas e finais alternativos.
- Criador de histórias em cinco capítulos, com consequências entre decisões.
- Retrospectiva E-SE Wrapped com link compartilhável, visualização por link e cartão PNG.
- Montador de histórias em cinco capítulos, com decisões ramificadas e retrospectiva personalizada no estilo Wrapped.
- Histórico local resumido das últimas dez histórias concluídas e opção de copiar a retrospectiva.
- Votação local para comparar escolhas neste dispositivo.
- Criador de cenários local com pré-visualização.
- Central de feedback com formulários públicos do GitHub para bugs e sugestões.
- Seção demonstrativa da futura IA: texto, imagens geradas e simulação de internet (ainda não conectados).
- Pesquisa e filtros.
- Aviso de cookies com preferências; nenhuma ferramenta de analytics é carregada nesta versão.
- Layout responsivo, navegação por teclado, rótulos e foco visível.
- Manifesto de instalação, ícone e cache offline básico (PWA).
- Metadados para compartilhamento social, robots.txt e sitemap.xml.

## Estrutura
- `index.html`: estrutura e telas.
- `styles.css`: identidade visual e responsividade.
- `app.js`: cenários, navegação, votos, criação e consentimento.
- `legal/`: documentos informativos iniciais.
- `.github/ISSUE_TEMPLATE/`: formulários de bug e sugestão.

## Domínio e publicação
Consulte [docs/dominio-e-publicacao.md](docs/dominio-e-publicacao.md) para endereço GitHub Pages, requisitos do Registro.br e configuração de DNS. O domínio próprio ainda não foi registrado nem verificado. A hospedagem GitHub Pages também aguarda ativação manual em Settings → Pages → Source → GitHub Actions; veja o guia.

## Antes de publicar ou monetizar
Os documentos legais são modelos iniciais e contêm campos que precisam ser preenchidos com dados verdadeiros. Revise-os com profissional qualificado conforme o país/estado de operação, especialmente LGPD, direitos autorais, pagamentos, reembolsos e regras para menores. Não anuncie conformidade jurídica garantida.

## Privacidade e dados
O MVP não possui login, backend próprio, pagamentos, analytics, geração de imagens ou análise por IA. O recurso de compartilhar histórias codifica as escolhas no próprio link; quem receber o link poderá visualizar a história. O feedback abre formulários de Issues no GitHub, que podem ser públicos. Dados de interação e cenários criados ficam no navegador do próprio dispositivo. Limpar os dados do site pode apagá-los.

## Licença
Ainda não definida. Não reutilize imagens, marcas ou textos de terceiros sem autorização.
