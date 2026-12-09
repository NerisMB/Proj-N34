/* Proxy gratuito (Cloudflare Workers) para o N34 falar com o Discord. VERSÃO 6.
   O navegador bloqueia a API do Discord (CORS); este mini servidor repassa só o necessário e libera o acesso.
   O que ele faz (e só isso):
     • LER:     canal, canais do servidor, mensagens e quem é o bot   (GET)
     • MANDAR:  uma mensagem no canal (texto, resposta, embed)        (POST   /channels/ID/messages)
     • ENVIAR:  imagens/vídeos anexados à mensagem (até 25 MB)         (POST   /channels/ID/messages, multipart)   [novo na versão 4]
     • REAGIR:  colocar uma reação (emoji) numa mensagem               (PUT    /channels/ID/messages/ID/reactions/EMOJI/@me)   [novo na versão 5]
     • APAGAR:  uma mensagem, ou várias de uma vez                    (DELETE /channels/ID/messages/ID  e  POST .../bulk-delete)
     • CANAIS:  criar um canal no servidor (ex.: canal de logs)       (POST   /guilds/ID/channels)         [novo na versão 3]
     • PERFIL:  trocar nome e foto do bot, e o apelido dele no servidor   (PATCH  /users/@me  e  /guilds/ID/members/@me)   [novo na versão 6]
     • IMAGEM:  baixar imagem do CDN do Discord                       (GET /img?u=...)
   O token do bot NÃO fica guardado aqui: ele passa direto no cabeçalho de cada pedido, vindo do seu N34.
   Opcional: crie a variável ORIGEM (ex.: https://seunome.github.io) para só o seu site poder usar este proxy.
   Para atualizar: Cloudflare > Workers & Pages > seu worker > Edit code > apague tudo, cole este arquivo e clique em Deploy. */
const VERSAO = 6;
const LIMITE_PERFIL = 1500000;   // a foto do bot vai dentro do pedido (texto base64); o N34 manda 256×256, bem menor que isso
const LIMITE_ARQ = 25 * 1024 * 1024;   // o Discord aceita 10 MB por arquivo (mais em servidores com boost)
const DISCORD = "https://discord.com";

export default {
  async fetch(req, env) {
    const cors = {
      "Access-Control-Allow-Origin": env.ORIGEM || "*",
      "Access-Control-Allow-Headers": "Authorization, Content-Type",
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
      "Access-Control-Expose-Headers": "Retry-After",
      "Access-Control-Max-Age": "86400"
    };
    const texto = (msg, status) => new Response(msg, { status, headers: cors });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    const u = new URL(req.url), p = u.pathname, m = req.method;

    /* o N34 pergunta a versão para saber o que este proxy já aceita */
    if (p === "/versao" && m === "GET")
      return new Response(JSON.stringify({ v: VERSAO, metodos: ["GET", "POST", "PUT", "PATCH", "DELETE"] }), { status: 200, headers: { ...cors, "Content-Type": "application/json" } });

    let alvo, corpo, tipoCorpo = "application/json";
    if (m === "GET") {
      if (/^\/api\/v10\/channels\/\d+(\/messages)?$/.test(p) || /^\/api\/v10\/guilds\/\d+\/channels$/.test(p) || p === "/api/v10/users/@me") alvo = DISCORD + p + u.search;   // canal, mensagens, canais do servidor, quem é o bot
      else if (p === "/img") {                                                                                              // imagem do CDN do Discord
        let x; try { x = new URL(u.searchParams.get("u") || ""); } catch { return texto("endereço inválido", 400); }
        if (x.protocol !== "https:" || !/^(cdn\.discordapp\.com|media\.discordapp\.net|images-ext-\d+\.discordapp\.net)$/.test(x.hostname))
          return texto("endereço não permitido", 400);
        alvo = x.href;
      } else return texto("rota não permitida", 404);
    } else if (m === "POST") {
      if (!/^\/api\/v10\/channels\/\d+\/messages(\/bulk-delete)?$/.test(p) && !/^\/api\/v10\/guilds\/\d+\/channels$/.test(p)) return texto("rota não permitida", 404);   // mandar mensagem / apagar várias / criar canal
      const tipo = req.headers.get("Content-Type") || "";
      if (/^multipart\/form-data/i.test(tipo) && /^\/api\/v10\/channels\/\d+\/messages$/.test(p)) {   // mensagem com arquivos
        if ((+req.headers.get("Content-Length") || 0) > LIMITE_ARQ) return texto("arquivos grandes demais (máx. 25 MB)", 413);
        corpo = await req.arrayBuffer();
        if (corpo.byteLength > LIMITE_ARQ) return texto("arquivos grandes demais (máx. 25 MB)", 413);
        tipoCorpo = tipo;
      } else {
        corpo = await req.text();
        if (corpo.length > 20000) return texto("pedido grande demais", 413);
      }
      alvo = DISCORD + p;
    } else if (m === "PUT") {
      if (!/^\/api\/v10\/channels\/\d+\/messages\/\d+\/reactions\/[^\/]+\/@me$/.test(p)) return texto("rota não permitida", 404);   // reagir a uma mensagem
      alvo = DISCORD + p; corpo = "";
    } else if (m === "PATCH") {
      if (p !== "/api/v10/users/@me" && !/^\/api\/v10\/guilds\/\d+\/members\/@me$/.test(p)) return texto("rota não permitida", 404);   // perfil do bot / apelido do bot no servidor
      corpo = await req.text();
      if (corpo.length > LIMITE_PERFIL) return texto("pedido grande demais", 413);
      alvo = DISCORD + p;
    } else if (m === "DELETE") {
      if (!/^\/api\/v10\/channels\/\d+\/messages\/\d+$/.test(p)) return texto("rota não permitida", 404);                // apagar uma mensagem
      alvo = DISCORD + p;
    } else return texto("método não permitido", 405);

    const cab = { Authorization: req.headers.get("Authorization") || "", "User-Agent": "DiscordBot (n34, 6.0)" };
    const init = { method: m, headers: cab };
    if (corpo !== undefined) { cab["Content-Type"] = tipoCorpo; init.body = corpo; }
    const r = await fetch(alvo, init);
    const h = new Headers(r.headers); for (const k in cors) h.set(k, cors[k]);
    return new Response(r.status === 204 ? null : r.body, { status: r.status, headers: h });
  }
};
