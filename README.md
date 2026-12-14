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

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy.yml` compila e publica o site ao enviar alterações para a branch `main`. Ele também pode ser iniciado manualmente na aba **Actions**. O prefixo de URL é definido pelo nome do repositório, então os links funcionam em uma página de projeto (`https://<owner>.github.io/<repo>/`).

1. Crie um repositório vazio no GitHub para este projeto (sem inicializar com README, licença ou `.gitignore`).
2. Na pasta do projeto, inicialize o Git e envie a branch `main`:

   ```sh
   git init -b main
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/<owner>/<repo>.git
   git push -u origin main
   ```

3. No GitHub, abra **Settings → Pages** e escolha **GitHub Actions** como origem de publicação.
4. Acompanhe o workflow em **Actions**. Quando terminar, o endereço do site estará no ambiente `github-pages` do deploy.

Para validar localmente o prefixo de uma página de projeto, defina `ELEVENTY_PATH_PREFIX` para `/<repo>/` antes de executar `npm run build`. Sem essa variável e fora do GitHub Actions, o site usa `/` para desenvolvimento local.
