# Dois anos de nós ❤️

Página comemorativa de Ezio e Anna Laura, feita com React, TypeScript, Vite, Tailwind CSS e Motion. As fontes, o favicon e a imagem de compartilhamento são servidos com o próprio site.

## Executar no Codespaces

Use Node.js 24 e rode:

```sh
npm ci
npm run dev
```

Abra a porta 5173 pela aba **Ports** do Codespaces. Para compilar e conferir o resultado de produção:

```sh
npm run build
npm run preview
```

## Manutenção

- Edite a carta em `src/Letter.tsx` e os nomes, o título e as datas em `src/App.tsx`.
- Ajuste a aparência em `src/styles.css` e as partículas em `src/Atmosphere.tsx`.
- Se mudar o endereço público, atualize `og:url` e `og:image` em `index.html`. Para trocar a imagem do WhatsApp, substitua `public/compartilhar.png` e mantenha as dimensões declaradas nos metadados.

## Publicação

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como origem. Cada push para `main` executa o workflow **Publicar no GitHub Pages**. Também é possível executá-lo manualmente pela aba **Actions**.

O endereço deste repositório é [ezioweb.github.io/2-anos](https://ezioweb.github.io/2-anos/). Com o deploy concluído, a página pública funciona sem login, mesmo com o Codespace fechado.
