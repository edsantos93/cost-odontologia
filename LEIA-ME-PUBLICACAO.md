# Publicação da Cost Odontologia na Hostinger

## 1. Qual pacote publicar

Use o ZIP **cost-odontologia-hostinger.zip**. Ele já contém o site compilado e não precisa de Node.js, Bun, banco de dados, servidor de desenvolvimento ou qualquer serviço de execução do Lovable.

O arquivo `index.html` está no nível principal do ZIP. Extraia todo o conteúdo do pacote diretamente em `public_html`, mantendo as pastas `assets`, `fonts` e `obrigado`.

Não envie o ZIP de código-fonte para `public_html`.

## 2. Segurança caso já exista outro site

1. No Gerenciador de Arquivos da Hostinger, faça um backup completo de `public_html` antes de substituir qualquer arquivo.
2. Se o site atual precisar continuar disponível, não apague sua pasta: publique esta versão em outro domínio/subdomínio ou em uma pasta separada e configure o domínio correspondente.
3. Se esta landing page substituirá o site atual, remova os arquivos antigos somente depois de concluir e verificar o backup.
4. Extraia o ZIP e confirme que `public_html/index.html` existe, sem uma pasta intermediária.
5. Ative/valide o HTTPS do domínio no painel da Hostinger e force HTTPS pelo painel, se desejar. O `.htaccess` incluído apenas bloqueia listagem de diretórios e dá suporte às rotas; ele não altera redirecionamentos de HTTPS.

## 3. Domínio e SEO

A versão foi configurada para:

`https://implante.clinicacost.com.br`

Esse endereço aparece na URL canônica, em `og:url`, na imagem de compartilhamento, em `robots.txt` e em `sitemap.xml`.

Se o domínio mudar, substitua esse endereço em:

- `src/routes/index.tsx`;
- `public/robots.txt`;
- `public/sitemap.xml`.

Depois, gere novamente o pacote. A página `/obrigado` possui `noindex` e não faz parte do sitemap.

## 4. Formulário de agendamento

O formulário abre pelos botões de agendamento e envia `name`, `email`, `phone`, `source` e `submitted_at` em JSON para o webhook já existente do GoHighLevel/LeadConnector:

`https://services.leadconnectorhq.com/hooks/epn5rKSjaJ4bGyQtwEEx/webhook-trigger/4ef9f543-e563-440a-bb6a-b3ef8244cbe4`

Não há banco de dados, login ou função de servidor nesta landing page. O navegador envia os dados diretamente ao webhook e, somente após uma resposta HTTP de sucesso, abre `/obrigado`.

O endereço do webhook é público por natureza no JavaScript, como já ocorria no site. Não adicione tokens privados ou senhas ao código do navegador. Restrinja a origem no serviço externo se essa opção estiver disponível.

Após publicar, faça um agendamento real controlado e confirme o recebimento no GoHighLevel. O teste de desenvolvimento não enviou dados reais. Se o provedor bloquear o novo domínio por CORS, será necessário liberar `https://implante.clinicacost.com.br` no provedor ou usar um pequeno endpoint PHP próprio; essa segunda opção não está incluída porque o webhook atual já recebe envios diretos do navegador.

## 5. Serviços externos preservados

- **GoHighLevel/LeadConnector:** recebe o formulário; depende da conta e do plano já contratados pela clínica.
- **Google Tag Manager (`GTM-K8NB3SMH`):** carrega tags e integrações configuradas na conta do Google, incluindo as que já existirem no contêiner. O funcionamento e eventuais custos dependem dessas configurações.
- **Onmid (`reports.onmid.app/r/lp-cost`):** durante os testes, uma tag carregada pelo GTM substituiu os endereços diretos do WhatsApp por esse endereço de rastreamento antes de abrir a conversa. Esse redirecionamento já é controlado pelo contêiner externo; seu funcionamento e eventuais custos dependem da conta/configuração da Onmid.
- **Google Maps:** exibe o mapa incorporado; não exige chave no código desta página.
- **WhatsApp:** abre a conversa com o número `(48) 99999-9926`, usando o destino já existente.
- **Google, Instagram e Facebook:** links públicos de avaliações, mapa/rotas e redes sociais.

Imagens, vídeo, favicon e fontes estão dentro do pacote. Não há chamadas obrigatórias a `/__l5e/`, ao domínio de preview do Lovable ou ao armazenamento temporário usado anteriormente.

Nenhum banner de consentimento de cookies foi encontrado no projeto. O GTM e as tags externas foram preservados; verifique se a configuração de consentimento adequada à sua operação está ativa no próprio contêiner.

## 6. Testes e publicação

Após enviar os arquivos, verifique:

- `https://implante.clinicacost.com.br/`;
- `https://implante.clinicacost.com.br/obrigado` com atualização da página;
- imagens, vídeo, menu de perguntas, comparador antes/depois e carrossel de depoimentos;
- botões de WhatsApp, Instagram, Facebook, Google Reviews e rota no mapa;
- um envio real controlado do formulário e o respectivo recebimento no webhook;
- compartilhamento da página e carregamento de `robots.txt` e `sitemap.xml`.

## 7. Editar e gerar uma nova versão

O ZIP **cost-odontologia-codigo-fonte.zip** contém o projeto editável, sem credenciais, `node_modules` ou saídas de build.

Requisitos no computador de desenvolvimento: Bun e Node.js compatíveis com as dependências do projeto.

```bash
bun install --frozen-lockfile
bun run build:hostinger
```

O comando gera `dist-hostinger/`, contendo somente os arquivos estáticos para publicação. Envie o conteúdo dessa pasta ao `public_html` ou compacte-o de modo que `index.html` fique no nível principal do ZIP.

Para desenvolvimento local:

```bash
bun run dev
```

Os textos e componentes visuais estão em `src/components/landing/`; o formulário está em `src/components/BookingDialog.tsx`; as rotas estão em `src/routes/`; as mídias locais estão em `public/assets/`; e as fontes em `public/fonts/`.

## 8. Pendências

Não há pendência de arquivos ou de configuração obrigatória no pacote. Restam apenas as verificações no domínio publicado e um envio real controlado do formulário, que exigem acesso à Hostinger e autorização para criar um registro no serviço de agendamento.
