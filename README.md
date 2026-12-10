# Cost Odontologia

Landing page importada do pacote de código-fonte fornecido pelo suporte.

- Prévia: https://edsantos93.github.io/cost-odontologia/
- Produção original: https://implante.clinicacost.com.br/
- Publicação da prévia: GitHub Actions, workflow `pages.yml`.
- Compilação para Hostinger: `npm install` e `npm run build:hostinger`.

O script `prepare-pages.mjs` adapta somente a saída compilada à subpasta do GitHub Pages e adiciona noindex. O roteador reconhece o endereço da prévia. A saída Hostinger continua preparada para a raiz do domínio.

O formulário mantém o webhook externo LeadConnector; Analytics/GTM e links externos foram preservados. Nenhum envio real de formulário foi feito na importação. Funcionamento completo da captação depende do serviço externo e deve ser validado pelo responsável.

Veja também LEIA-ME-PUBLICACAO.md e VALIDACAO.md, recebidos com o pacote; as verificações relatadas nesses arquivos são do fornecedor.
