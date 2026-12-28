# sorocabamotopecas

Site da Sorocaba Moto Peças (sorocabamotopecas.com.br), para publicar no Cloudflare Pages.

## Como funciona

- **`site/`** é exatamente o que vai ao ar: HTML, CSS, JS, imagens, fontes e `_headers`. Não há etapa de build.
- Mudança em `site/` ou `VERSION` na `main` dispara **Publicar site** (`.github/workflows/publicar.yml`): confere as versões e a sintaxe e publica com o `wrangler`.
- Em pull requests, só as conferências rodam.
- A publicação fica desligada até existir a variável `CF_PAGES_PROJECT`.

## Ligar a publicação

1. No Cloudflare, criar um projeto do Pages por envio direto (sugestão de nome: `sorocabamotopecas`), com `main` como branch de produção.
2. Em **Settings > Secrets and variables > Actions**, criar os segredos `CLOUDFLARE_API_TOKEN` (permissão Account > Cloudflare Pages > Edit) e `CLOUDFLARE_ACCOUNT_ID`.
3. Na aba **Variables**, criar `CF_PAGES_PROJECT` com o nome do projeto. `CF_PAGES_BRANCH` é opcional (padrão `main`).
4. Rodar **Actions > Publicar site > Run workflow** e conferir no endereço `pages.dev`.
5. No projeto do Pages, adicionar o domínio `sorocabamotopecas.com.br`.

## Onde mudar os dados

- WhatsApp e horário usado no aviso de aberto ou fechado: início de `site/app.js`.
- Textos, endereço, CNPJ, horários escritos e dados para o Google (JSON-LD): `site/index.html`.

## Versão

```bash
python3 scripts/nova-versao.py "O que mudou"
```

Atualiza os arquivos de `site/`, o `VERSION` e o `CHANGELOG.md`. Rode também ao trocar uma imagem, porque os arquivos de `assets/` ficam em cache por um ano.

## Pendências

- `logo.png` e `fachada.jpg` são provisórios. Trocar pelo logo em SVG ou PNG grande e pela foto original.
