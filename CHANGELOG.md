# Changelog

Todas as mudanças notáveis deste projeto serão documentadas neste arquivo.

## [1.3.1] - 2026-11-01

### fix(ranking)
- **Escopo**: Ranking público, ranking pessoal, lista de produtos e mapa.
- **Arquivos afetados**:
  - `src/utils.js`
  - `src/products.js`
  - `src/i18n.js`
  - `src/ui/ranking.js`
  - `src/main.js`
  - `src/map.js`
  - `styles/main.css`
  - `package.json`
- **Descrição**:
  - Removido o filtro rígido de expiração de 30 dias (`.gte('created_at', thirtyDaysAgo)`) em `getRanking()`, permitindo que os produtos cadastrados pelos usuários continuem visíveis e não sejam ocultados sem permissão.
  - Implementada a função utilitária `isProductOutdated()` para calcular se um registro possui mais de 30 dias.
  - Adicionada badge visual `⏰ Desatualizado` nos cards de produtos do Ranking Global, Meu Ranking Pessoal e Minha Lista para sinalizar preços antigos.
  - Adicionado banner informativo no topo da listagem do ranking quando todos os produtos encontrados estiverem desatualizados ("Não encontramos produtos atualizados nos últimos 30 dias. Exibindo registros anteriores com preços que podem ter sofrido alterações.").
  - Atualizado o título do estado vazio (`empty-state`) para "Não encontramos produtos atualizados." com suporte a internacionalização (PT/EN).
  - Adicionada badge de produto desatualizado nos popups do mapa comunitário.
