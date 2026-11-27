# Escalaê — landing page da lista de espera (React + Vite)

Landing responsiva com timer, demo interativa (agendamento, convite, confirmação com fila de espera e chamada), linha do tempo, formulário de lista de espera e FAQ. Paleta e logo do brand book do Escalaê.

## Rodar no seu computador

Precisa do Node.js 18 ou mais novo.

```bash
npm install
cp .env.example .env     # preencha o formulário (veja abaixo)
npm run dev              # abre em http://localhost:5173
```

Para gerar a versão de produção:

```bash
npm run build            # saída em dist/, com o HTML da página já pré-renderizado
npm run preview          # testa o build localmente
npm run build:spa        # (opcional) build sem pré-renderização
```

### Pré-renderização (SEO)

O `npm run build` faz três passos: compila o site, compila uma versão para servidor (`src/entry-server.jsx`) e roda `scripts/prerender.mjs`, que grava o HTML completo da página dentro de `dist/index.html`. Assim o Google e quem abre sem JavaScript recebem o texto pronto, e no navegador o React "hidrata" a página em vez de recriá-la. Não usa nenhum pacote extra.

Se criar componentes que usam `window` ou `document`, deixe isso dentro de `useEffect`, para não quebrar o build.

## Configurar (faça antes de publicar)

1. **Receber os cadastros.** Em `.env`, preencha UMA opção (ordem de prioridade):
   - `VITE_FORM_ENDPOINT`: endpoint do Formspree/Getform (ex.: `https://formspree.io/f/xxxxxxx`)
   - `VITE_WHATSAPP`: seu número com DDI+DDD, só dígitos (ex.: `5561999999999`)
   - `VITE_EMAIL`: e-mail, como último recurso

   Se nada estiver preenchido, o formulário avisa que ainda não está conectado e não recebe nada.
2. **Região.** `VITE_REGIAO` (ex.: `Brasília e entorno`). Aparece nos textos da página.
3. **Datas e timer.** Em `src/config.js`: `testesData` (hoje 07/01/2027, 19h, fuso -03:00), `testesTexto` e `betaTexto`. São previsões; atualize se mudarem.

No Vercel, as variáveis `VITE_*` vão em **Project Settings → Environment Variables**.

## Publicar no Vercel

1. Suba a pasta para um repositório no GitHub.
2. No Vercel: **Add New → Project**, escolha o repositório. Ele detecta o Vite sozinho (build `npm run build`, saída `dist`).
3. Cadastre as variáveis de ambiente e faça o deploy.
4. Use o link final na bio, com rastreio:
   `https://SEU-DOMINIO/?utm_source=instagram&utm_medium=bio&utm_campaign=lista_espera`

O formulário envia junto os parâmetros `utm_*` e `ref`, então dá para ver de onde veio cada cadastro.

## Estrutura

```
public/
  logo_escala_e.svg e favicon.svg
  telas/           prints reais do app (webp), usados em "Como funciona"
src/
  config.js        datas, região, formulário (lê o .env)
  styles.css       todo o visual (paleta do brand book)
  App.jsx          monta a página
  hooks/useCountdown.js
  entry-server.jsx  usado só no build, gera o HTML
scripts/prerender.mjs  injeta o HTML em dist/index.html
  components/
    Header, Hero, Timer, Pain, HowItWorks, AppScreens,
    Timeline, LeadForm, Faq, Footer, StickyCta, Reveal
```

## Paleta

`#00C853` verde · `#0D0D0D` preto · `#FFD600` amarelo · `#F5F5F5` off-white · `#1A1A1A` cinza escuro.
Títulos em Exo 2 (itálico), texto em Roboto (Google Fonts).

## Notas

- A seção "Como funciona" usa **prints reais do app** (`public/telas/`), agrupados por etapa em `src/components/AppScreens.jsx`. Para trocar um print, substitua o `.webp` com o mesmo nome (ou edite a lista `SCREENS`). A barra do topo (foto de perfil e notificações) foi recortada.
- Os prints têm dados de teste (nome "Lukaku", foto, grupo "Tesoura Nervosa", quadra "Escola de Futebol Euro Brasil Academy"). Antes de publicar, confirme que pode expor esses dados ou refaça os prints com dados fictícios.
- O logo (`public/logo_escala_e.svg`) é o arquivo original com a área útil recortada. Ele tem uma sombra cinza; o brand book pede logo sem sombra, então confirme com quem fez a marca se há uma versão limpa.
- Para prévia com imagem no WhatsApp/Instagram, coloque um `og.png` (1200x630) em `public/` e descomente a tag `og:image` em `index.html`.
- Os textos prometem usar o contato só para falar da beta e atender pedidos de exclusão. Só mantenha isso se for cumprir.
