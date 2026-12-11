# Pacotes de dados offline

O repositório publica os dados em **GitHub Releases**, e não como arquivos comuns no histórico Git. Isso evita o limite de 100 MB por arquivo do GitHub e evita aumentar desnecessariamente o clone do código.

Release permanente: <https://github.com/lucasmmonte0705-maker/SimuladorEleitoral2/releases/tag/dados-offline>

## Pacotes

- `simulador-malhas-municipais-zonas.zip`: malhas municipais e estaduais, zonas eleitorais e zonas por cidade, preservando a estrutura de diretórios e os anos da fonte.
- `simulador-resultados-municipios-zonas.zip`: resultados publicados por município e zona, para os anos e cargos existentes na fonte.
- `manifest-dados-offline.json` e `SHA256SUMS.txt`: origem, commit exato, inventário, tamanhos e verificação de integridade.

Os dois pacotes deixam de fora, por enquanto, os dados e geometrias de locais de votação. O pacote geográfico também deixa de fora bairros e áreas dos locais. Esses níveis ficam para uma etapa posterior.

## Fonte e atualização

Os pacotes são construídos automaticamente a partir do repositório público [matheus-sigoli/Sigoli-TSE](https://github.com/matheus-sigoli/Sigoli-TSE), usando o commit registrado no manifesto. A execução pode ser iniciada manualmente em **Actions → Publicar dados offline do simulador → Run workflow**. Uma alteração no workflow também dispara uma nova publicação.

**Importante:** os arquivos do Release ficam disponíveis para download, mas ainda não foram conectados ao carregador do HTML. A integração para que o simulador passe a ler esses pacotes sem depender dos servidores do Sigoli será uma etapa separada.

A presença de dados de um cargo ou ano na origem não significa automaticamente que a interface atual do simulador já ofereça esse cargo ou ano.
