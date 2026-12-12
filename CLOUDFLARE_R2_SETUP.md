# Configuração do acervo externo (Cloudflare R2)

Este plano mantém o HTML no GitHub Pages e transfere os arquivos grandes de resultados e malhas para um bucket R2. O bucket fica privado; um Cloudflare Worker chamado `simulador-eleitoral-dados` entrega apenas leitura pública dos caminhos `data/`, `geo/` e `ibge/`.

## 1. Criar o bucket

1. Crie uma conta gratuita em https://dash.cloudflare.com/.
2. No painel, abra **Storage & databases → R2 Object Storage**.
3. Ative o R2, se solicitado.
4. Crie um bucket chamado exatamente **simulador-eleitoral-data**.
5. Use a classe **Standard**.

Não habilite acesso público direto no bucket. O Worker fará a entrega dos arquivos.

## 2. Criar as credenciais de envio dos arquivos

1. No R2, abra **Manage R2 API Tokens**.
2. Crie um token com **Object Read & Write**.
3. Restrinja o token ao bucket **simulador-eleitoral-data**.
4. Copie o **Access Key ID** e o **Secret Access Key**. O segredo só aparece na criação.

Essas credenciais serão usadas apenas pelo GitHub Actions para enviar os arquivos. Não as coloque no HTML nem as compartilhe no chat.

## 3. Criar o Worker uma única vez

1. Abra **Workers & Pages → Create → Create Worker**.
2. Dê o nome exato **simulador-eleitoral-dados**.
3. Faça a criação inicial com o código de exemplo padrão; não é necessário configurar domínio próprio.
4. Abra as configurações do Worker e adicione um **R2 Bucket Binding**:
   - Variable name: `DATA`
   - Bucket: `simulador-eleitoral-data`
5. Salve a configuração.

O workflow do GitHub substituirá o código de exemplo pelo Worker deste repositório e fará as próximas atualizações.

## 4. Criar o token para publicar o Worker

No painel Cloudflare, crie um **Account API Token** para automação. Use a permissão de edição de Workers (Workers Scripts Edit / Workers Editor) e limite ao Worker `simulador-eleitoral-dados`, se a tela permitir. Se a Cloudflare exigir permissão de leitura das configurações da conta para o Wrangler, inclua Account Settings Read.

Como o Worker já terá sido criado manualmente, o token não precisa de permissão para criar outros Workers.

## 5. Guardar as credenciais no GitHub

No repositório https://github.com/lucasmmonte0705-maker/SimuladorEleitoral2:

1. Abra **Settings → Secrets and variables → Actions**.
2. Em **Repository secrets**, crie:
   - `CLOUDFLARE_ACCOUNT_ID` — Account ID mostrado no painel Cloudflare.
   - `CLOUDFLARE_API_TOKEN` — token de publicação do Worker.
   - `R2_ACCESS_KEY_ID` — Access Key ID do token S3 do R2.
   - `R2_SECRET_ACCESS_KEY` — Secret Access Key do token S3 do R2.

Não envie esses valores em mensagens nem os coloque em arquivos do repositório.

## 6. Publicar os dados

Depois que a alteração for incorporada à branch `main):

1. Abra a aba **Actions** do GitHub.
2. Escolha **Preparar e publicar acervo no Cloudflare R2**.
3. Clique em **Run workflow**.
4. Mantenha o commit padrão do Sigoli e a opção de publicar o Worker marcada.
5. Aguarde a conclusão.

O workflow baixa um snapshot fixado do Sigoli-TSE, seleciona os resultados e malhas, inclui o espelho IBGE, compacta JSON e envia tudo ao bucket. Ele não altera nem apaga os dados dos repositórios antigos. O comando de sincronização apaga somente objetos antigos dentro do bucket dedicado `simulador-eleitoral-data`, para evitar sobras de versões anteriores.

## 7. Endereço do Worker

Depois da primeira publicação, o endereço será semelhante a:

`https://simulador-eleitoral-dados.<subdominio-da-conta>.workers.dev`

Copie o endereço exato exibido pelo Cloudflare. O HTML do simulador será configurado para usar esse endereço na próxima etapa.

## Custos e limites

- O R2 Standard inclui 10 GB-mês de armazenamento, 1 milhão de operações Class A e 10 milhões de operações Class B por mês; a transferência de saída é gratuita.
- O Worker Free inclui 100.000 requisições por dia. Se o simulador ultrapassar esse volume, poderemos migrar para Workers Paid ou, futuramente, servir o bucket por um domínio próprio.
- O endpoint `r2.dev` é limitado para desenvolvimento; por isso o plano usa o Worker `workers.dev` em vez de expor diretamente o bucket.

Documentação:
- https://developers.cloudflare.com/r2/pricing/
- https://developers.cloudflare.com/r2/get-started/s3/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/authorization/
