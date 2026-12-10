# Validação da versão estática

## Testes concluídos

- Build de produção concluído com pré-renderização de `/` e `/obrigado/`.
- `index.html` no nível principal e página de confirmação em `obrigado/index.html`.
- Comparação visual da abertura desktop com a landing page atual, sem diferença de pixels na captura testada.
- Desktop em 1440 × 1000 px, tablet em 768 × 1024 px e celular em 390 × 844 px.
- Ausência de rolagem horizontal no tablet e no celular; imagem móvel correta carregada no celular.
- Todas as imagens, o vídeo, o favicon e as fontes locais carregados.
- Reprodução do vídeo local verificada em navegador.
- Carrossel de depoimentos, comparador antes/depois por teclado e perguntas frequentes operados com sucesso.
- Links de WhatsApp preservados; o redirecionamento pelo Onmid, introduzido pelo GTM, também foi observado.
- Canonical, Open Graph, imagem social, `robots.txt` e `sitemap.xml` verificados.
- Acesso direto e atualização da rota `/obrigado/` verificados, além do link de retorno ao início.
- Formulário testado com dados fictícios e webhook interceptado pelo navegador de teste: o payload continha nome, e-mail, telefone, origem e data; a navegação para a confirmação ocorreu após resposta simulada 200.
- Resposta simulada 500 do webhook testada: a página de sucesso não foi exibida e a mensagem de erro apareceu.
- Nenhum envio real foi feito e nenhum registro foi criado no serviço de agendamento.
- Nenhum erro de console, JavaScript ou HTTP local no fluxo normal do build final.

## O que ainda precisa ser verificado após a publicação

- Upload correto em `public_html`, HTTPS e funcionamento do `.htaccess` no Apache da Hostinger. O arquivo foi incluído, mas não foi possível executá-lo no servidor local de arquivos estáticos.
- Um envio real controlado do formulário e o recebimento no GoHighLevel/LeadConnector, mediante autorização do responsável.
- GTM, Onmid, Analytics, mapa, links externos e redirecionamentos no domínio final.
- Compartilhamento social real com a imagem publicada no domínio final.

A publicação e essas verificações dependem de acesso à conta da Hostinger e ao domínio ativo.
