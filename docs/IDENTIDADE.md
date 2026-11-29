# Identidade visual · marc·os

<img src="marca/simbolo.svg" width="72" alt="Símbolo m·">

## Conceito

O domínio `marc.os.eti.br` é um *domain hack*: **marc + os = marcos**. A marca nasce dele.

- O **ponto dourado** é a assinatura. É o ponto do domínio, o "·" que separa e une `marc` e `os`,
  e lembra um cursor de terminal (no site, ele pisca quando o mouse passa sobre o logo).
- O **símbolo `m·`** é a versão compacta: a inicial com o ponto, para favicon, avatar e ícone de app.
- O **wordmark `marc·os`** aparece no topo do site e nos cards.

## Símbolo

Arquivo: [`marca/simbolo.svg`](marca/simbolo.svg) (igual a `public/favicon.svg`).

Construção, numa grade de 32 × 32:

| Elemento | Medida |
|---|---|
| Quadrado | 32 × 32, cantos com raio 7, preenchido `#0a0a0a` |
| "m" | 3 hastes (x = 5,4 · 13,4 · 21,4) e 2 arcos de raio 4, traço de 2,6, pontas arredondadas, `#e2e2e2` |
| Ponto | círculo de raio 2,4 em (25,6; 21,3), na linha de base do "m", `#c8b560` |

O "m" é desenhado com traços, não com fonte, para ficar igual em qualquer tela e nítido em 16 px.

**Regras de uso**
- Respeite uma margem livre de pelo menos ¼ da largura do símbolo em volta.
- Não troque a cor do ponto, não gire, não aplique sombra nem contorno.
- Tamanho mínimo: 16 px (aba do navegador).

## Wordmark

`marc` + ponto + `os`, em **Inter Semibold**, com espaçamento entre letras de −0,02 em.
O ponto é um círculo de 0,26 em, apoiado na linha de base, com 0,07 em de respiro de cada lado
(no código: `.ponto` em `src/app/app.css`).

## Cores

Os nomes são os das variáveis CSS em `src/styles.css`. Os contrastes seguem a WCAG 2.1
(texto normal precisa de pelo menos 4,5:1).

### Tema escuro (padrão)

| Uso | Variável | Cor | Contraste com o fundo |
|---|---|---|---|
| Fundo | `--cor-fundo` | `#0a0a0a` | — |
| Cartões | `--cor-fundo-card` | `#111111` | — |
| Texto | `--cor-texto` | `#e2e2e2` | 15,3:1 |
| Texto secundário | `--cor-texto-secundario` | `#8a8a8a` | 5,7:1 |
| Destaque (ouro) | `--cor-destaque` | `#c8b560` | 9,6:1 |
| Bordas | `--cor-borda` | `#222222` | — |

### Tema claro

| Uso | Variável | Cor | Contraste com o fundo |
|---|---|---|---|
| Fundo (papel) | `--cor-fundo` | `#f7f6f2` | — |
| Cartões | `--cor-fundo-card` | `#ffffff` | — |
| Texto | `--cor-texto` | `#1a1a1a` | 16,1:1 |
| Texto secundário | `--cor-texto-secundario` | `#5c5b55` | 6,3:1 |
| Destaque (ouro escuro) | `--cor-destaque` | `#7d6818` | 5,0:1 |
| Bordas | `--cor-borda` | `#e2dfd5` | — |

O ouro do tema escuro (`#c8b560`) teria só 1,9:1 sobre o fundo claro, por isso o tema claro usa
um ouro mais escuro. No símbolo, que tem fundo próprio, o ouro é sempre `#c8b560`.

### Alto contraste

| Tema | Fundo | Texto | Destaque |
|---|---|---|---|
| Escuro | `#000000` | `#ffffff` | `#ffd84d` (15,2:1) |
| Claro | `#ffffff` | `#000000` | `#4d3f00` (10,4:1) |

## Tipografia

- **Inter** (Google Fonts) para tudo: 600 em títulos e no wordmark, 300 em subtítulos, 400 em texto.
- **Monoespaçada do sistema** (`--fonte-mono`) para tags de tecnologia, domínio e comandos de terminal.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `public/favicon.svg` | Favicon em navegadores modernos |
| `public/favicon.ico` | Favicon de reserva (16, 32 e 48 px) |
| `public/apple-touch-icon.png` | Ícone ao salvar o site na tela inicial do celular (180 px) |
| `public/og-cover.png` | Card de compartilhamento (LinkedIn, WhatsApp), 1200 × 630 |
| `docs/marca/banner-escuro.png` · `banner-claro.png` | Banner do README do GitHub |
| `docs/marca/simbolo.svg` | Símbolo para avatar e outros usos |

Os PNGs foram gerados a partir do SVG e de um layout HTML renderizado no Chromium.
Para mudar o texto do card ou do banner, edite o layout e gere de novo, mantendo as medidas.
