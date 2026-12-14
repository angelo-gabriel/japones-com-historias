# Japonês com histórias

Site estático de aprendizado de japonês construído com [11ty](https://www.11ty.dev/).

## Desenvolvimento

Requer Node.js e npm.

```sh
npm install
npm run dev
```

O servidor local atualiza o site durante o desenvolvimento. Para gerar os arquivos estáticos em `_site/`, execute:

```sh
npm run build
```

## Estrutura

- `src/stories/`: histórias e conteúdo de estudo.
- `src/_includes/layouts/`: layouts reutilizáveis.
- `src/assets/`: estilos, scripts e outros arquivos estáticos.

A página inicial reúne histórias com busca textual e filtros por tema e nível. Cada história inclui o texto japonês com furigana, tradução, vocabulário e pontos de gramática.
