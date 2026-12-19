# Domínio e publicação do E-SE?

## Endereço público atual
O endereço gratuito planejado para o projeto é:

https://miguelvelosopc-beep.github.io/E-SE/

Ele não exige compra de domínio. A publicação ainda está bloqueada porque o GitHub Pages não foi habilitado no repositório; o workflow tentou criar o site e recebeu `Resource not accessible by integration`. A página só deve ser divulgada como ativa depois que a configuração manual abaixo for feita e a execução do GitHub Actions terminar com sucesso.

## Habilitar a hospedagem gratuita agora\n1. Abra o repositório [E-SE no GitHub](https://github.com/miguelvelosopc-beep/E-SE).\n2. Entre em **Settings → Pages**.\n3. Em **Build and deployment → Source**, selecione **GitHub Actions** e salve.\n4. Abra **Actions → Deploy E-SE to GitHub Pages** e execute **Run workflow** na branch `main` se o deploy não iniciar sozinho.\n5. Aguarde o resultado verde e teste `https://miguelvelosopc-beep.github.io/E-SE/`.\n\nA integração conectada consegue enviar arquivos e commits, mas não tem permissão para criar o site Pages por meio da API; por isso essa ativação precisa ser feita na interface do GitHub pelo administrador do repositório.\n\n## Domínio próprio
Sugestão de nome para pesquisar: `ese.com.br`. A disponibilidade não foi confirmada. Consulte diretamente o [Registro.br](https://registro.br/) antes de qualquer decisão. O Registro.br trata nomes com e sem hífen como equivalentes para comparação; portanto, `e-se.com.br` e `ese.com.br` não são duas opções independentes se uma delas já pertencer a alguém.

**Titularidade:** o Registro.br informa que o registro por pessoa física exige maioridade. Como o criador do projeto é adolescente, um responsável legal deve decidir se será o titular e conduzir o cadastro e eventual pagamento com os próprios dados verdadeiros. Não use dados de outra pessoa sem autorização. Não compartilhe CPF, endereço ou documentos no repositório.

## Configuração quando o domínio estiver registrado
1. No Registro.br, confirme que o domínio aparece como disponível e que o nome não conflita com marcas ou projetos existentes.
2. Peça ao responsável titular que conclua o registro e mantenha os dados de contato atualizados.
3. No GitHub, abra o repositório **E-SE → Settings → Pages**.
4. Verifique o domínio personalizado no GitHub antes de apontar o DNS, para reduzir risco de tomada de subdomínio.
5. Em **Custom domain**, informe o domínio exato e salve.
6. No DNS, para domínio raiz (`@`), configure os quatro registros A do GitHub Pages:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
7. Para `www`, crie um CNAME apontando diretamente para `miguelvelosopc-beep.github.io` (sem `/E-SE`).
8. Aguarde a propagação DNS, volte a **Settings → Pages** e habilite **Enforce HTTPS** quando estiver disponível.
9. Teste o domínio raiz, o `www`, HTTPS, redirecionamentos, links internos e links compartilhados.

Não crie um arquivo CNAME manual neste repositório enquanto o domínio não estiver registrado e configurado. Este projeto publica por GitHub Actions; nesse modo, a configuração do domínio é feita nas configurações do Pages.

## Segurança e limites
- Não use registros DNS curinga (`*`).
- Não configure DNS antes de verificar/adicionar o domínio no GitHub Pages.
- A propagação pode levar até 24 horas e o certificado HTTPS pode demorar a ficar pronto.
- GitHub Pages hospeda arquivos estáticos. Não fornece banco de dados, autenticação, API privada ou geração de IA.
- Nunca coloque chaves secretas de provedores no JavaScript do navegador ou no repositório.
- Um domínio não garante exclusividade de marca. Faça uma pesquisa de marca antes de uma exploração comercial.

## Fontes oficiais
- [Registro.br — quem pode registrar domínio](https://registro.br/ajuda/registro-de-novos-dominios/)
- [Registro.br — regras de domínio](https://registro.br/dominio/regras)
- [GitHub — configurar domínio personalizado e DNS](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub — HTTPS no Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
