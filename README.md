<div align="center">

<img src="og-image.jpg" alt="N34 — Explore, pesquise e acompanhe seus artistas favoritos" width="720">

<br>

# N34

**Explore, pesquise e acompanhe seus artistas favoritos.**

<p>
  <a href="https://nerismb.github.io/Proj-N34/"><img alt="Abrir o site" src="https://img.shields.io/badge/ABRIR%20O%20SITE-a855f7?style=for-the-badge&logo=githubpages&logoColor=white"></a>
  <img alt="Conteúdo +18" src="https://img.shields.io/badge/CONTE%C3%9ADO-%2B18-7c3aed?style=for-the-badge">
  <img alt="PWA" src="https://img.shields.io/badge/PWA-instal%C3%A1vel-a855f7?style=for-the-badge&logo=pwa&logoColor=white">
</p>

<p>
  <img alt="HTML" src="https://img.shields.io/badge/HTML%20%C3%BAnico-index.html-3b1f66?style=flat-square&labelColor=050209">
  <img alt="Sem servidor" src="https://img.shields.io/badge/servidor-nenhum-3b1f66?style=flat-square&labelColor=050209">
  <img alt="Sincronização cifrada" src="https://img.shields.io/badge/sincroniza%C3%A7%C3%A3o-cifrada-3b1f66?style=flat-square&labelColor=050209">
  <img alt="Funciona offline" src="https://img.shields.io/badge/offline-sim-3b1f66?style=flat-square&labelColor=050209">
  <img alt="Português" src="https://img.shields.io/badge/idioma-pt--BR-3b1f66?style=flat-square&labelColor=050209">
</p>

<sub>🔞 Site para maiores de 18 anos. Ele mostra conteúdo adulto vindo do Rule 34.</sub>

</div>

---

## 💜 O que é

O **N34** é um cliente web para o [Rule 34](https://rule34.xxx) feito para quem quer acompanhar artistas em vez de ficar rolando resultados soltos. Tudo roda no seu navegador: é um único `index.html`, sem servidor e sem conta própria. Você usa o seu User ID e a sua API key do Rule 34, e seus favoritos, grupos e galeria ficam iguais no PC e no celular.

> 🌙 Visual escuro em tons de roxo. A cor do site inteiro pode ser trocada em **⚙ Configurações > Aparência**.

## ✨ Recursos

| | |
|---|---|
| 🏠 **Início** | Atalhos, buscas salvas, pesquisas recentes e resumo dos seus números. |
| 🔎 **Explorar** | Busca por tags com ordem *Recentes*, *Populares* e *Trending*, e lembra a ordem e o período escolhidos. |
| 🏆 **TOP 10** | As tags mais bem avaliadas, prontas para favoritar. |
| 👤 **Seguindo** | Siga personagens e artistas, com ícone automático, e veja os posts deles em ordem aleatória. |
| ⭐ **Favoritos** | Seus artistas, com aviso de **NOVO** quando alguém posta algo. Ao abrir, o post já é marcado como lido. |
| 🗂️ **Grupos** | Organize imagens em grupos coloridos, que podem ser reordenados arrastando. |
| 🖼️ **Galeria** | Guarde as imagens de que mais gosta, com filtros, seleção em lote e ordem aleatória. |
| 📥 **Minhas imagens** | Reúne as imagens de um canal do seu Discord, com visual de chat, favoritos e visualizador. |
| 🔗 **Links** | Sua lista de links, com grupos e opção de copiar tudo. |
| 🚫 **Blacklist** | Esconda as tags que você não quer ver. |

### 🎞️ Visualizador

- Abre a imagem reduzida e troca sozinho pela **original** (dá para desligar para poupar dados).
- Player de vídeo próprio, com passagem automática e comentários do Rule 34.
- Segue ou deixa de seguir personagens e artistas direto das tags (☆ / ★).
- Gestos no celular e atalhos no PC.

| Tecla | O que faz |
|:---:|---|
| `←` `→` | Troca de imagem |
| `G` | Liga ou desliga a imagem na galeria |
| `D` | Baixa a imagem |
| `M` | Liga ou desliga o som do vídeo |
| `F` | Tela cheia |
| `J` `L` | Volta ou avança 5 segundos no vídeo |

## 🔄 Sincronização entre aparelhos

Entre no site em cada aparelho, abra **⚙ Configurações** e use o **mesmo User ID e a mesma API key** do Rule 34. A sincronização começa sozinha e se repete a cada 2 minutos com o site aberto.

- Sincroniza favoritos (inclusive os de *Minhas imagens*), grupos, galeria, seguindo, buscas salvas, links e blacklist.
- Os dados são **cifrados no aparelho** (AES-GCM, chave derivada do seu User ID + API key) antes de sair. O serviço de armazenamento, o [textdb.online](https://textdb.online), só vê texto embaralhado.
- A bolinha em **⚙ > Sincronização** mostra o estado: 🟢 em dia, 🟡 sincronizando, 🔴 erro.
- O botão **Desfazer última** volta ao que o aparelho tinha antes de receber mudanças do outro.

> 🔒 Sua API key fica só no navegador e nunca é enviada em texto puro.

## 📱 Instalar como app

O N34 é um PWA, então abre como aplicativo e funciona mesmo sem internet (o visual e as fontes ficam em cache).

- **Android / Chrome:** use o botão *Instalar o N34 no celular* na página inicial.
- **iPhone:** Safari > Compartilhar > **Adicionar à Tela de Início**.

## 🚀 Publicar no GitHub Pages

1. Crie um repositório e envie **todos** os arquivos para a raiz (**Add file > Upload files**).
2. Vá em **Settings > Pages**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e salve.
3. Em 1 ou 2 minutos o site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

Para atualizar, envie o `index.html` novo por cima. Se o `sw.js` mudou, envie ele também, senão o navegador pode continuar mostrando a versão antiga.

> Se mudar o endereço do site, troque `nerismb.github.io/Proj-N34` nas meta tags do começo do `index.html`, que são as do cartão de prévia no Discord.

## 🔑 Primeiros passos

1. Abra o site e toque em **⚙ Configurações**.
2. No Rule 34, em **Minha conta > Opções**, copie o **User ID** e a **API key**.
3. Cole os dois no N34 e toque em **Salvar**.

## 🤖 Minhas imagens e o Discord (opcional)

A aba **Minhas imagens** precisa de um bot seu no Discord, com as permissões *View Channels* e *Read Message History*. Para importar o **histórico antigo** do canal, o navegador precisa de um proxy gratuito: crie um Cloudflare Worker e cole nele o arquivo [`extras/discord-proxy.js`](extras/discord-proxy.js). O passo a passo aparece na própria tela da aba.

- O token do bot fica só no aparelho e não entra na sincronização nem no backup.
- As imagens ficam guardadas no navegador (IndexedDB) e não sincronizam entre aparelhos.

## 🗃️ Estrutura

```text
N34/
├── index.html              ← o site inteiro
├── 404.html                ← faz funcionar /favorites, /explore, /top, /groups e /gallery
├── sw.js                   ← service worker (app instalável e modo offline)
├── manifest.webmanifest    ← nome, ícones e atalhos do app
├── og-image.jpg            ← cartão de prévia (Discord, redes sociais)
├── .nojekyll               ← impede o GitHub de ignorar arquivos
├── icons/                  ← ícones do app
├── extras/
│   └── discord-proxy.js    ← proxy opcional para o histórico do Discord
└── LEIA-ME.txt             ← histórico detalhado de mudanças
```

## 💾 Seus dados

- Tudo fica no seu navegador (`localStorage` e IndexedDB).
- Para levar os dados sem sincronizar, use **Exportar backup** e **Importar backup** em **⚙ > Dados**.
- Limpar os dados do site apaga tudo o que não foi sincronizado ou exportado.

## ⚠️ Aviso

O N34 é um projeto independente e **não tem ligação com o Rule 34**. Ele só consulta a API pública do serviço usando a sua própria conta. O conteúdo exibido é adulto (+18) e de responsabilidade de quem o publica no Rule 34. Use apenas se tiver idade para isso e se for legal no seu país.

---

<div align="center">

<sub>Feito com 💜 em roxo · <a href="https://nerismb.github.io/Proj-N34/">nerismb.github.io/Proj-N34</a></sub>

</div>
