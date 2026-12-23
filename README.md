# Dois anos de nós ❤️

Página comemorativa de Ezio e Anna Laura, feita com Next.js 16.2.12 (App Router), React, TypeScript, Tailwind CSS e Motion. As fontes, o favicon e a imagem de compartilhamento são servidos com o próprio site.

## Executar no Codespaces

Use Node.js 24 e rode:

```sh
npm ci
npm run dev
```

Abra a porta 3000 pela aba **Ports** do Codespaces. Para gerar o site estático em `out/`:

```sh
npm run build
```

## Manutenção

- Edite a carta em `src/app/Letter.tsx` e os nomes, o título e as datas em `src/app/page.tsx`.
- Ajuste a aparência em `src/app/styles.css` e as partículas em `src/app/Atmosphere.tsx`.
- Se mudar o endereço público, atualize `url` em `src/app/layout.tsx` e `basePath` em `next.config.ts`. Para trocar a imagem do WhatsApp, substitua `public/compartilhar.png` e mantenha as dimensões declaradas nos metadados.

## Publicação

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como origem. Cada push para `main` executa o workflow **Publicar no GitHub Pages**. Também é possível executá-lo manualmente pela aba **Actions**.

O endereço deste repositório é [ezioweb.github.io/2-anos](https://ezioweb.github.io/2-anos/). Com o deploy concluído, a página pública funciona sem login, mesmo com o Codespace fechado.
