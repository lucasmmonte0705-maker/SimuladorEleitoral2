# Pacotes de dados offline

O repositório publica os dados em **GitHub Releases**, e não como arquivos comuns no histórico Git. Isso evita o limite de 100 MB por arquivo do GitHub e evita aumentar desnecessariamente o clone do código.

Release permanente: <https://github.com/lucasmmonte0705-maker/SimuladorEleitoral2/releases/tag/dados-offline>

## Pacotes

- `simulador-malhas-municipais-zonas.zip`: malhas municipais e estaduais, zonas eleitorais e zonas por cidade, preservando a estrutura de diretórios e os anos da fonte.
- `simulador-resultados-municipios-zonas.zip`: resultados publicados por município e zona, para os anos e cargos existentes na fonte.
- `manifest-dados-offline.json` e `SHA256SUMS.txt`: origem, commit exato, inventário, tamanhos e verificação de integridade.

Os dois pacotes deixam de fora, por enquanto, os dados e geometrias de locais de votação. O pacote de resultados também exclui dados por bairros; o pacote geográfico exclui bairros e áreas dos locais. Esses níveis ficam para uma etapa posterior.

## Dados adicionais encontrados na fonte

A versão atual do Sigoli.TSE contém mais do que os dados presidenciais, de governador e senador já usados no HTML atual:

- Eleições municipais de **2024**, para prefeito e vereador.
- Eleições gerais de **2026** com Presidente, Governador, Senador, Deputado Federal e Deputado Estadual/Distrital.
- Dados de Deputados e outros cargos para várias eleições anteriores, com cobertura variável por ano e UF.
- Registros históricos de eleições e plebiscito, desde 1945 e, para algumas séries presidenciais por estado, até o fim do século XIX.

Esses arquivos entram no pacote para preservação e possível integração futura. A presença de um resultado no pacote não ativa automaticamente um cargo/ano na interface do simulador atual; isso exige adaptar a interface e os cálculos correspondentes.

## Fonte, licença e atualização

Os pacotes são construídos a partir do repositório público [matheus-sigoli/Sigoli-TSE](https://github.com/matheus-sigoli/Sigoli-TSE), usando o commit registrado no manifesto. O repositório de origem não declara uma licença no cadastro do GitHub. Os arquivos de origem apontam principalmente para dados eleitorais do TSE e malhas do IBGE; a atribuição e o commit de origem são preservados para permitir conferência e revisão dos termos aplicáveis.

A execução pode ser iniciada manualmente em **Actions → Publicar dados offline do simulador → Run workflow**. Uma alteração no workflow também dispara uma nova publicação.

**Importante:** os arquivos do Release ficam disponíveis para download, mas ainda não foram conectados ao carregador do HTML. A integração para que o simulador passe a ler esses pacotes sem depender dos servidores do Sigoli será uma etapa separada.
