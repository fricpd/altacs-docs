# Central de Ajuda do altacs

Documentação do altacs (painel de gestão remota de CPEs da Altarede Sistemas), gerada com [Astro Starlight](https://starlight.astro.build), no mesmo formato da Central de Ajuda do Altchat (`../altchat-docs`).

- `site/` — o site (conteúdo em `site/src/content/docs`, em Markdown/MDX).
- `site/src/assets/telas/` — capturas de tela, tiradas de um ambiente de demonstração com dados fictícios pelo roteiro `tests/capturas` do repositório do painel. Para refazer, rode o roteiro de lá; não edite as imagens à mão.

## Regra de texto

Descrever sempre pelo que o usuário vê e pelo efeito, com o vocabulário do painel: **ACS**, regras, scripts, contato periódico.

## Editar

```bash
cd site
npm install
npm run dev      # pré-visualização em http://localhost:4321
npm run build    # gera site/dist
```

## Publicar

O workflow `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main` que altere `site/` (igual ao do Altchat). Domínio: `docs.altacs.altsistemas.com.br` (arquivo `site/public/CNAME`).
