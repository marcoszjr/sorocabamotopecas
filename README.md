# sorocabamotopecas

Site da Sorocaba Moto Peças (sorocabamotopecas.com.br), para publicar no Cloudflare Pages.

## Como funciona

- **`site/`** é exatamente o que vai ao ar: HTML, CSS, JS, imagens, fontes e `_headers`. Não há etapa de build.
- Mudança em `site/` ou `VERSION` na `main` dispara **Publicar site** (`.github/workflows/publicar.yml`): confere as versões e a sintaxe e publica com o `wrangler`.
- Em pull requests, só as conferências rodam.
- Sem os segredos da Cloudflare, nada é publicado e a execução mostra um aviso.

## Ligar a publicação

1. Em **Settings > Secrets and variables > Actions**, criar os segredos `CLOUDFLARE_API_TOKEN` (permissão Account > Cloudflare Pages > Edit) e `CLOUDFLARE_ACCOUNT_ID`.
2. Rodar **Actions > Publicar site > Run workflow**. O projeto `sorocabamotopecas` é criado no Pages na primeira vez.
3. Conferir no endereço `pages.dev` e, no projeto do Pages, adicionar `sorocabamotopecas.com.br` em **Custom domains**.

Variáveis opcionais: `CF_PAGES_PROJECT` (padrão `sorocabamotopecas`) e `CF_PAGES_BRANCH` (padrão `main`).

## Onde mudar os dados

- WhatsApp e horário usado no aviso de aberto ou fechado: início de `site/app.js`.
- Textos, endereço, CNPJ, horários escritos e dados para o Google (JSON-LD): `site/index.html`.
- Página da oficina: `site/oficina.html` (no ar, `/oficina`). O topo e o rodapé são repetidos nas duas páginas, então mude nas duas.

## Versão

```bash
python3 scripts/nova-versao.py "O que mudou"
```

Atualiza os arquivos de `site/`, o `VERSION` e o `CHANGELOG.md`. Rode também ao trocar uma imagem, porque os arquivos de `assets/` ficam em cache por um ano.

## Marca e fotos

- `marca/` guarda o logo original (PDF CMYK) e a versão em SVG. O site usa `site/assets/logo.png`, gerado a partir dele, porque o SVG tem textura e pesa mais.
- O verde do site é `#8fd33e`, o do modelo aprovado. Não trocar pelo verde do PDF do logo.
- `placa.jpg` (foto inicial) é provisória: foi recortada de uma captura de tela do modelo, e o WhatsApp antigo da placa foi apagado. Trocar pela foto original quando houver.
- `fachada.jpg` está em baixa resolução. Trocar quando houver uma foto maior.
