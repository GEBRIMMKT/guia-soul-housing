/* Soul Housing: navegação, busca, idiomas e telas */
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const guarda = { ler: k => { try { return localStorage.getItem("soul-" + k); } catch { return null; } }, por: (k, v) => { try { localStorage.setItem("soul-" + k, v); } catch {} } };
  let lang = guarda.ler("lang") || ((navigator.language || "pt").startsWith("pt") ? "pt" : "en");
  let momento = guarda.ler("momento") || "chegar";
  let feitos = new Set(JSON.parse(guarda.ler("saida") || "[]"));
  const t = o => (o == null ? "" : typeof o === "string" ? o : o[lang]);
  const u = k => t(GUIA.ui[k]), x = k => t(GUIA.textos[k]);
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n] || ""}</svg>`;
  const larg = (n, max) => { const [w, h] = MEDIDAS[n]; return Math.round(w * Math.min(1, max / Math.max(w, h))); };
  const foto = (n, alt = "", s = "100vw", ansioso) => { const d = MEDIDAS[n];
    return `<img src="fotos/${n}-p.webp" ${d ? `width="${d[0]}" height="${d[1]}" srcset="fotos/${n}-p.webp ${larg(n, 1000)}w, ${d[2] ? `fotos/${n}-m.webp ${larg(n, 1700)}w, ` : ""}fotos/${n}.webp ${d[0]}w" sizes="${s}"` : ""} alt="${alt}" ${ansioso ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`; };
  const mapa = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const zap = (k = "zap") => `https://wa.me/${GUIA.whatsapp}?text=${encodeURIComponent(x(k))}`;
  const largo = matchMedia("(min-width:760px)");
  const ONDA = "M0 90V52C150 10 330 0 520 22C720 46 860 76 1060 58C1220 44 1330 20 1440 30V90Z";
  const fora = 'target="_blank" rel="noopener"';
  const atende = () => { const h = +new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: "America/Sao_Paulo" }).format(new Date()); return h >= GUIA.atendimento[0] && h < GUIA.atendimento[1]; };
  const status = () => `<p class="status ${atende() ? "on" : ""}">${atende() ? u("online") : u("offline")}</p>`;
  /* Horário do pôr do sol de hoje, sempre em Brasília */
  const horaSol = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date()).map(i => [i.type, +i.value]));
    const R = Math.PI / 180, lat = -15.79, lon = -47.93, g = 2 * Math.PI / 365 * (Math.round((Date.UTC(p.year, p.month - 1, p.day) - Date.UTC(p.year, 0, 1)) / 864e5) + .75);
    const eq = 229.18 * (.000075 + .001868 * Math.cos(g) - .032077 * Math.sin(g) - .014615 * Math.cos(2 * g) - .040849 * Math.sin(2 * g));
    const dec = .006918 - .399912 * Math.cos(g) + .070257 * Math.sin(g) - .006758 * Math.cos(2 * g) + .000907 * Math.sin(2 * g) - .002697 * Math.cos(3 * g) + .00148 * Math.sin(3 * g);
    const ha = Math.acos(Math.cos(90.833 * R) / (Math.cos(lat * R) * Math.cos(dec)) - Math.tan(lat * R) * Math.tan(dec)) / R;
    const min = Math.round(720 - 4 * (lon - ha) - eq - 180), h = Math.floor(min / 60), m = String(min % 60).padStart(2, "0");
    return lang === "pt" ? `${h}h${m}` : `${h - 12}:${m} pm`;
  };
  const poente = () => { const p = GUIA.poente; return `<section class="poente" id="sol"><div class="poente-txt"><h2>${t(p.t)}</h2><p>${t(p.hoje)} ${horaSol()}. ${t(p.assistir)}</p><ul>${p.lugares.map(([n, m]) => `<li><a href="${mapa(m)}" ${fora}>${n}</a></li>`).join("")}</ul></div>
      <img src="fotos/bsb-entardecer-p.webp" srcset="fotos/bsb-entardecer-p.webp 1000w, fotos/bsb-entardecer.webp 1800w" sizes="(min-width:960px) 64vw, 110vw" width="1800" height="1180" alt="${t(p.alt)}" loading="lazy" decoding="async"><svg class="onda" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="${ONDA}"/></svg></section>`; };
  const rota = () => { const [v, a, b] = decodeURIComponent(location.hash.slice(1)).split("-"); return ["inicio", "studio", "info", "explorar", "contato"].includes(v) ? { v, a, b } : { v: "inicio" }; };

  /* ---------- Moldura ---------- */
  const menu = [["inicio", "house", "inicio"], ["studio", "bed-double", "studio"], ["info", "info", "info"], ["explorar", "compass", "explorar-noroeste"], ["contato", "message-circle", "contato"]];
  function moldura(r) {
    const regras = r.v === "info" && r.a === "regras";
    const link = (k, h, on) => `<a href="#${h}" ${on ? 'aria-current="page"' : ""}>${u(k)}</a>`;
    $("#pular").textContent = u("pular");
    $("#topo").innerHTML = `<a class="marca" href="#inicio">Soul Housing</a>
      <nav class="menu" aria-label="${lang === "pt" ? "Seções" : "Sections"}">${link("inicio", "inicio", r.v === "inicio")}${link("studio", "studio", r.v === "studio")}${link("info", "info-chegar", r.v === "info" && !regras)}${link("regras", "info-regras", regras)}${link("explorar", "explorar-noroeste", r.v === "explorar")}${link("contato", "contato", r.v === "contato")}</nav>
      <div class="acoes"><button class="lupa" data-busca aria-label="${u("buscar")}">${ic("search")}</button>
      <div class="idioma" role="group" aria-label="Idioma / Language">${["pt", "en"].map(l => `<button data-lang="${l}" aria-pressed="${l === lang}" aria-label="${l === "pt" ? "Português" : "English"}">${l.toUpperCase()}</button>`).join("")}</div></div>`;
    $("#barra").innerHTML = menu.map(([v, i, h]) => `<a href="#${h}" ${r.v === v ? 'aria-current="page"' : ""}>${ic(i)}<span>${u(v === "info" ? "infoCurto" : v)}</span></a>`).join("");
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.body.dataset.tela = r.v;
    $("#rodape").innerHTML = `<svg class="onda" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="${ONDA}"/></svg><div class="rodape-corpo"><a class="marca" href="#inicio">Soul Housing</a><p>${GUIA.chegada.endereco.linhas.slice(1).join("<br>")}</p><div class="rodape-links"><a href="${zap()}" ${fora}>WhatsApp</a><a href="${GUIA.airbnb}" ${fora}>Airbnb</a><a href="${mapa(GUIA.mapa)}" ${fora}>${u("mapa")}</a>${/claude/.test(location.host) ? "" : `<a href="${GUIA.pdf[lang][0]}" download="${GUIA.pdf[lang][1]}">${u("pdf")}</a>`}</div></div>`;
  }

  /* ---------- Telas ---------- */
  const seg = (itens, atual, rotulo) => `<div class="seg" role="group" aria-label="${rotulo}">${itens.map(([id, nome, h]) => h ? `<a href="#${h}" ${id === atual ? 'aria-current="true"' : ""}>${nome}</a>` : `<button data-momento="${id}" aria-pressed="${id === atual}">${nome}</button>`).join("")}</div>`;
  const linha = l => `<li><a class="linha" href="#${l.rota}">${ic(l.icone)}<span>${t(l.t)}</span>${ic("chevron-right")}</a></li>`;

  function painel() {
    const m = GUIA.momentos[momento], n = GUIA.saida.length;
    const hora = m.hora ? `<div class="hora"><span>${t(m.rotulo)}</span><strong>${t(m.hora)}</strong></div>` : "";
    const lista = momento === "sair"
      ? `<div class="progresso"><p>${feitos.size} ${u("feito")} ${n}</p><div class="trilho"><i style="width:${feitos.size / n * 100}%"></i></div><ul class="mini">${GUIA.saida.map((s, i) => `<li class="${feitos.has(i) ? "ok" : ""}">${t(s.t)}</li>`).join("")}</ul></div>`
      : `<ul class="linhas">${m.linhas.map(linha).join("")}</ul>`;
    const bot = momento === "chegar" ? `<div class="botoes"><a class="bt cheio" href="#info-chegar">${u("passo")}</a><a class="bt" href="${mapa(GUIA.mapa)}" ${fora}>${ic("map-pin")}${u("mapa")}</a></div>`
      : momento === "sair" ? `<div class="botoes"><a class="bt cheio" href="#info-sair">${u("lista")}</a></div>` : "";
    return `<div class="painel ${momento}">${hora}<div class="painel-corpo">${lista}${bot}</div></div>`;
  }

  /* Wi-Fi: some do site se a linha "wifi" sair do conteudo.js */
  const wifi = (h = "h2") => GUIA.wifi ? `<div class="wifi" id="wifi"><${h}>${u("wifiT")}</${h}><dl><div><dt>${u("rede")}</dt><dd>${GUIA.wifi.rede}</dd></div><div><dt>${u("senha")}</dt><dd class="wifi-senha">${GUIA.wifi.senha}</dd></div></dl><button class="bt cheio" data-copiar aria-live="polite">${u("copiar")}</button></div>` : "";

  /* Galeria em linhas: cada foto aparece inteira e as linhas fecham sem sobras */
  function linhasDeFotos(f) {
    const r = n => MEDIDAS[n][0] / MEDIDAS[n][1], soma = l => l.reduce((s, i) => s + r(f[i][0]), 0), rows = [];
    if (largo.matches) {
      let l = []; f.forEach((_, i) => { l.push(i); if (soma(l) >= 1.95) { rows.push(l); l = []; } });
      if (l.length) rows.length ? rows[rows.length - 1].push(...l) : rows.push(l);
    } else {
      let par = null; f.forEach(([n], i) => { if (r(n) > .8) rows.push([i]); else if (par) { par.push(i); par = null; } else rows.push(par = [i]); });
    }
    return rows.map(l => ({ l, r: i => r(f[i][0]), soma: soma(l) }));
  }
  const galeria = a => `<div class="galeria">${linhasDeFotos(a.f).map(o => `<div class="g-linha">${o.l.map(i => { const [n, pt, en] = a.f[i], leg = lang === "pt" ? pt : en;
    return `<button style="flex:${o.r(i).toFixed(4)} 1 0" data-visor="${a.id}|${i}" aria-label="${u("ampliar")}: ${leg}">${foto(n, "", `(min-width:960px) ${Math.round(o.r(i) / o.soma * 90)}vw, ${Math.round(o.r(i) / o.soma * 100)}vw`)}<span>${leg}</span></button>`; }).join("")}</div>`).join("")}</div>${a.f.length > 7 ? `<div class="botoes mais"><button class="bt" data-todas>${u("verTodas")} (${a.f.length})</button></div>` : ""}`;

  const telas = {
    inicio: () => `
      <section class="capa">
        <picture><source media="(min-width:600px)" srcset="fotos/quarto-noite-m.webp 1700w, fotos/quarto-noite.webp 2600w" sizes="100vw"><img src="fotos/capa-clara.webp" srcset="fotos/capa-clara-p.webp 800w, fotos/capa-clara.webp 1300w" sizes="100vw" alt="${lang === "pt" ? "Quarto do Studio, com cama de casal, manta terracota e janela ampla" : "The studio's bedroom, with a double bed, a terracotta throw and a wide window"}" fetchpriority="high"></picture>
        <div class="capa-texto"><h1>${u("ola")}</h1><p>${u("sub")}</p><a class="bt claro" href="#info-chegar">${u("verCheckin")}</a></div>
        <svg class="onda" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="${ONDA}"/></svg>
      </section>
      <section class="achar"><button class="campo" data-busca>${ic("search")}<span>${u("busca")}</span></button>
        <nav class="atalhos" aria-label="${lang === "pt" ? "Atalhos" : "Shortcuts"}">${GUIA.atalhos.map(a => `<a href="#${a.rota}">${ic(a.icone)}<span>${t(a.t)}</span></a>`).join("")}</nav>
        <p class="sol-hoje">${t(GUIA.poente.linha)} <b>${horaSol()}</b>. <a href="#inicio-sol">${t(GUIA.poente.onde)}</a></p></section>
      ${GUIA.wifi ? `<section class="bloco wifi-sec">${wifi()}</section>` : ""}
      <section class="bloco sobre"><div class="sobre-txt"><h2>${u("sobre")}</h2><p>${u("sobreTxt")}</p><a class="bt" href="#studio">${u("verFotos")}</a></div>
        <a class="colagem" href="#studio" aria-label="${u("verFotos")}">${["sala-aparador", "mesa-prato", "quarto-luz"].map(n => foto(n, "", "(min-width:960px) 32vw, 55vw")).join("")}</a></section>
      <section class="faixa"><div class="bloco momento"><h2>${u("momento")}</h2>
        ${seg(Object.entries(GUIA.momentos).map(([k, m]) => [k, t(m.nome)]), momento, u("momento"))}
        <div id="painel" aria-live="polite">${painel()}</div></div></section>
      <section class="tira-sec"><h2>${u("ambientes")}</h2><div class="tira">${[["quarto", "quarto-janela"], ["sala", "sala-vertical"], ["mesa", "mesa-vertical"], ["cozinha", "cozinha-lado"], ["banheiro", "banheiro-armarios"]].map(([id, f]) => `<a href="#studio-${id}">${foto(f, "", "(min-width:960px) 28vw, 80vw")}<span>${t(GUIA.fotos.find(x => x.id === id).nome)}</span></a>`).join("")}</div></section>
      <section class="bloco terreo"><div class="cab"><h2>${u("perto")}</h2><p>${u("pertoSub")}</p></div>
        <div class="fita">${GUIA.lugares.filter(l => l.foto).map(cartao).join("")}</div><a class="bt" href="#explorar-noroeste">${u("verBairro")}</a></section>
      ${poente()}`,

    studio: r => {
      const a = GUIA.fotos.find(f => f.id === r.a) || GUIA.fotos[0], prox = GUIA.fotos[(GUIA.fotos.indexOf(a) + 1) % GUIA.fotos.length];
      return `<section class="bloco pagina"><h1>${u("conheca")}</h1>
        <div class="chips">${GUIA.fotos.map(f => `<a href="#studio-${f.id}" ${f === a ? 'aria-current="true"' : ""}>${t(f.nome)}</a>`).join("")}</div>
        ${galeria(a)}
        ${a.id === "predio" ? `<p class="nota">${t(GUIA.condominio.d)}</p>` : ""}<div class="botoes"><a class="bt" href="#studio-${prox.id}">${u("seguinte")} ${t(prox.nome).toLowerCase()}${ic("chevron-right")}</a></div></section>`;
    },

    info: r => {
      const a = GUIA.info[r.a] ? r.a : "chegar";
      return `<section class="bloco pagina info-${a}"><h1>${t(GUIA.info[a].titulo)}</h1>
        ${seg(Object.entries(GUIA.info).map(([k, i]) => [k, t(i.nome), "info-" + k]), a, u("info"))}${partes[a](r)}</section>`;
    },

    explorar: r => {
      const bsb = r.a === "brasilia";
      const topo = `<h1>${bsb ? x("bsbT") : x("explorarT")}</h1>${seg([["noroeste", x("noroeste"), "explorar-noroeste"], ["brasilia", x("brasilia"), "explorar-brasilia"]], bsb ? "brasilia" : "noroeste", u("explorar"))}`;
      if (bsb) return `<section class="bloco pagina">${topo}<div class="passeios">${GUIA.passeios.map(p => `<a class="passeio" href="${mapa(p.m)}" ${fora}><div class="moldura">${foto(p.foto, t(p.n))}</div><h2>${t(p.n)}</h2><p>${t(p.d)}</p><span class="ir">${ic("map-pin")}${u("mapa")}</span></a>`).join("")}</div></section>${poente()}<p class="creditos bloco">${t(GUIA.creditos)}</p>`;
      const f = GUIA.filtros.some(c => c.id === r.b) ? r.b : "todos", ok = GUIA.lugares.filter(l => f === "todos" || l.c === f), no = ok.filter(l => l.no), ar = ok.filter(l => !l.no);
      return `<section class="bloco pagina">${topo}
        <div class="chips">${GUIA.filtros.map(c => `<a href="#explorar-noroeste-${c.id}" ${c.id === f ? 'aria-current="true"' : ""}>${c.icone ? ic(c.icone) : ""}${t(c.nome)}</a>`).join("")}</div>
        ${no.length ? `<h2>${x("complexo")}</h2><div class="grade">${no.map(cartao).join("")}</div>` : ""}
        ${ar.length ? `<h2>${x("arredores")}</h2><ul class="lugares">${ar.map(l => `<li><a href="${mapa(l.m)}" ${fora}><strong>${l.n}</strong><span>${t(l.d)}${l.e ? `<br>${l.e}` : ""}</span>${ic("map-pin")}</a></li>`).join("")}</ul>` : ""}
        <p class="nota">${x("delivery")}</p></section>`;
    },

    contato: () => `<section class="bloco pagina contato"><h1>${x("contatoT")}</h1>
      <div class="lucy"><p>${x("contatoD")}</p>${status()}<strong>${GUIA.whatsappTexto}</strong><a class="bt cheio" href="${zap()}" ${fora}>${ic("message-circle")}${u("falarZap")}</a></div>
      <ul class="linhas grandes"><li><a class="linha" href="${GUIA.airbnb}" ${fora}>${ic("smartphone")}<span>${x("chat")}<small>${x("chatD")}</small></span>${ic("arrow-up-right")}</a></li>
      <li id="portaria"><div class="linha">${ic("phone")}<span>${x("portaria")}<small>${x("portariaD")}</small></span></div></li></ul></section>`
  };

  const berco = () => { const b = GUIA.usar.flatMap(c => c.itens).find(i => i.id === "berco"); return `<article class="berco" id="berco"><div class="moldura">${foto(b.foto, t(b.t), "(min-width:960px) 45vw, 100vw")}</div><div><h2>${t(b.t)}</h2><p>${t(b.d)}</p><a class="bt cheio" href="${zap("zapBerco")}" ${fora}>${ic("message-circle")}${u("pedirBerco")}</a></div></article>`; };

  const partes = {
    chegar: () => { const c = GUIA.chegada; return `
      <div class="horarios"><div class="h-in"><span>Check-in</span><strong>${t(GUIA.momentos.chegar.hora)}</strong><small>${lang === "pt" ? "a partir desse horário" : "or later"}</small></div><div class="h-out"><span>Check-out</span><strong>${t(GUIA.momentos.sair.hora)}</strong><small>${lang === "pt" ? "até esse horário" : "or earlier"}</small></div></div>
      <div class="duas"><ol class="passos">${c.passos.map(p => `<li ${p.id ? `id="${p.id}"` : ""}><h3>${t(p.t)}</h3>${p.d ? `<p>${t(p.d)}</p>` : ""}</li>`).join("")}</ol>
      <div class="lados"><article id="endereco"><div class="moldura">${foto("fachada", lang === "pt" ? "Entrada do prédio" : "Building entrance", "(min-width:960px) 40vw, 100vw")}</div><h2>${t(c.endereco.t)}</h2><p>${c.endereco.linhas.join("<br>")}</p><a class="bt" href="${mapa(GUIA.mapa)}" ${fora}>${ic("map-pin")}${u("mapa")}</a></article>
      <article id="garagem"><div class="moldura">${foto("garagem-inteira", lang === "pt" ? "Vaga coberta no subsolo do prédio" : "Covered parking space underground", "(min-width:960px) 40vw, 100vw")}</div><h2>${t(c.garagem.t)}</h2><p>${t(c.garagem.d)}</p></article></div></div>`; },
    usar: r => { const cat = GUIA.usar.find(c => c.id === r.b || c.itens.some(i => i.id === r.b)) || GUIA.usar[0]; return `
      <div class="chips">${GUIA.usar.map(c => `<a href="#info-usar-${c.id}" ${c === cat ? 'aria-current="true"' : ""}>${ic(c.icone)}${t(c.nome)}</a>`).join("")}</div>
      ${cat.id === "tecnologia" ? wifi() : ""}
      <div class="duas equip"><div class="moldura">${foto(cat.foto, t(cat.nome), "(min-width:960px) 50vw, 100vw")}</div>
      <div class="itens">${cat.itens.filter(i => i.id !== "berco" && (i.id !== "wifi" || !GUIA.wifi)).map(i => i.d || i.foto ? `<details id="${i.id}" ${i.id === r.b ? "open" : ""}><summary>${ic(i.icone)}<span>${t(i.t)}</span>${ic("chevron-down")}</summary><div class="abre">${i.d ? `<p>${t(i.d)}</p>` : ""}${i.foto ? `<div class="moldura">${foto(i.foto, t(i.t), "(min-width:960px) 45vw, 100vw")}</div>` : ""}${i.rotulos ? `<div class="rotulos">${i.rotulos.map(o => `<span>${t(o)}</span>`).join("")}</div>` : ""}</div></details>` : `<div class="item" id="${i.id}">${ic(i.icone)}<span>${t(i.t)}</span></div>`).join("")}</div></div>${cat.id === "conforto" ? berco() : ""}`; },
    regras: () => `<ul class="regras">${GUIA.regras.map(g => `<li id="${g.id}">${ic(g.icone)}<div><h2>${t(g.t)}</h2>${g.d ? `<p>${t(g.d)}</p>` : ""}</div></li>`).join("")}</ul>`,
    sair: () => { const n = GUIA.saida.length, fim = feitos.size === n; return `
      <div class="saida"><div class="saida-topo ${fim ? "fim" : ""}"><div class="hora"><span>${t(GUIA.momentos.sair.rotulo)}</span><strong>${t(GUIA.momentos.sair.hora)}</strong></div><div class="progresso"><p aria-live="polite">${fim ? u("pronto") : `${feitos.size} ${u("feito")} ${n}`}</p><div class="trilho"><i style="width:${feitos.size / n * 100}%"></i></div></div></div>
      <ul class="check">${GUIA.saida.map((s, i) => `<li><label><input type="checkbox" data-saida="${i}" ${feitos.has(i) ? "checked" : ""}><b>${ic("check")}</b><span>${t(s.t)}</span></label></li>`).join("")}</ul>
      <button class="bt" data-limpar ${feitos.size ? "" : "hidden"}>${u("recomecar")}</button></div>`; }
  };

  function cartao(l) {
    if (!l.foto) return `<a class="cartao so-nome" href="${mapa(l.m)}" ${fora}><h3>${l.n}</h3><p>${t(l.d)}</p>${l.e ? `<p>${l.e}</p>` : ""}<span class="ir">${ic("map-pin")}${u("mapa")}</span></a>`;
    return `<a class="cartao${l.e ? " largo" : ""}" href="${mapa(l.m)}" ${fora}><div class="moldura">${foto(l.foto, (lang === "pt" ? "Fachada: " : "Storefront: ") + l.n, "(min-width:960px) 34vw, 100vw")}</div><h3>${l.n}</h3><p>${t(l.d)}</p>${l.e ? `<p>${l.e}</p>` : ""}${ic("map-pin")}</a>`;
  }

  /* ---------- Render ---------- */
  let antes = "";
  function render(foco = true) {
    const r = rota(), chave = r.v + (r.v === "info" || r.v === "studio" ? r.a : "");
    const pinta = () => {
      const chips = $(".chips")?.scrollLeft || 0;
      moldura(r); $("#conteudo").innerHTML = telas[r.v](r);
      const c = $(".chips"); if (c) { c.scrollLeft = chips; const at = $("[aria-current]", c); if (at && (at.offsetLeft < c.scrollLeft || at.offsetLeft + at.offsetWidth > c.scrollLeft + c.clientWidth)) c.scrollLeft = at.offsetLeft - 24; }
      const nome = $("#conteudo h1")?.textContent.replace(/\.$/, "") || ""; document.title = r.v === "inicio" ? "Soul Housing" : `${nome} | Soul Housing`;
      let alvo = foco && (r.b || (["contato", "inicio"].includes(r.v) && r.a)) ? document.getElementById(r.b || r.a) : null;
      if (alvo?.tagName === "DETAILS") alvo = $("summary", alvo);
      if (alvo) { alvo.scrollIntoView({ block: alvo.tagName === "SUMMARY" || alvo.id === "sol" ? "start" : "center" }); if (alvo.id !== "sol") alvo.classList.add("achou"); }
      else if (foco && chave !== antes) { scrollTo(0, 0); if (antes) $("#conteudo").focus({ preventScroll: true }); }
      antes = chave;
    };
    pinta();
  }

  /* ---------- Busca ---------- */
  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/wi[\s-]?fi/g, "wifi").replace(/check[\s-]?(in|out)/g, "check$1").replace(/micro[\s-]ondas/g, "microondas").replace(/[^a-z0-9+]+/g, " ").trim();
  const indice = () => [
    ...GUIA.busca,
    ...GUIA.usar.flatMap(c => c.itens.map(i => ({ icone: i.icone, rota: "info-usar-" + i.id, t: i.t, s: c.nome, k: i.k }))),
    ...GUIA.regras.map(g => ({ icone: g.icone, rota: "info-regras-" + g.id, t: g.t, s: GUIA.ui.regras, k: g.k })),
    ...GUIA.lugares.map(l => ({ icone: GUIA.filtros.find(f => f.id === l.c).icone, url: mapa(l.m), t: l.n, s: l.d, k: l.d.pt + " " + l.d.en })),
    ...GUIA.passeios.map(p => ({ icone: "compass", url: mapa(p.m), t: p.n, s: GUIA.textos.brasilia, k: p.n.pt + " " + p.n.en }))
  ].map(e => ({ ...e, a: norm(t(e.t)).split(" "), b: norm([e.k || "", typeof e.t === "string" ? "" : e.t.pt + " " + e.t.en].join(" ")).split(" ") }));
  const perto = (a, b) => { /* aceita um erro de digitação */
    if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)); };
  const vazias = new Set("de do da o a os as e em no na um uma para como onde the of to in on is where how do i my fica ficam tem ha qual meu minha posso can there are what".split(" "));
  function procurar(q) {
    let ps = norm(q).split(" ").filter(Boolean); const uteis = ps.filter(p => !vazias.has(p)); if (uteis.length) ps = uteis; if (!ps.length) return [];
    const achar = todas => indice().map(e => { let n = 0;
      for (const p of ps) { const m = e.a.includes(p) ? 12 : e.a.some(w => w.startsWith(p)) ? 9 : e.b.includes(p) ? 7 : e.b.some(w => w.startsWith(p)) ? 5 : p.length > 3 && [...e.a, ...e.b].some(w => perto(p, w)) ? 2 : 0; if (!m && todas) return null; n += m; }
      return n ? { e, n } : null; }).filter(Boolean).sort((p, q) => q.n - p.n).slice(0, 7).map(o => o.e);
    const certos = achar(true); return certos.length ? certos : achar(false);
  }
  const res = e => `<li><a class="linha" ${e.url ? `href="${e.url}" ${fora}` : `href="#${e.rota}"`} data-res>${ic(e.icone)}<span>${t(e.t)}<small>${t(e.s)}</small></span>${ic(e.url ? "arrow-up-right" : "chevron-right")}</a></li>`;
  function listar(q) {
    const r = q.trim() ? procurar(q) : GUIA.populares.map(i => i === 1 ? null : GUIA.busca[i]).filter(Boolean).concat(indice().filter(e => e.rota === "info-usar-wifi"));
    $("#resultados").innerHTML = r.length ? `<h2>${q.trim() ? u("resultados") : u("sugestoes")}</h2><ul class="linhas">${r.map(res).join("")}</ul>`
      : `<div class="vazio"><p><strong>${u("vazio")}</strong></p><p>${u("vazioDica")}</p><a class="bt cheio" href="${zap()}" ${fora}>${u("falar")}</a></div>`;
  }
  function abrirBusca() {
    const d = $("#busca"); d.setAttribute("aria-label", u("buscar"));
    d.innerHTML = `<form class="campo" role="search">${ic("search")}<input type="search" id="q" placeholder="${u("busca")}" aria-label="${u("busca")}" autocomplete="off" enterkeyhint="search"><button type="button" data-fechar aria-label="${u("fechar")}">${ic("x")}</button></form><div id="resultados" aria-live="polite"></div>`;
    listar(""); d.showModal(); $("#q").focus();
    $("#q").oninput = e => listar(e.target.value);
    $("form", d).onsubmit = e => { e.preventDefault(); if ($("#q").value.trim()) $("#resultados [data-res]")?.click(); };
  }

  /* ---------- Visor de fotos ---------- */
  function abrirVisor(id, i) {
    const a = GUIA.fotos.find(f => f.id === id), d = $("#visor"); d.setAttribute("aria-label", t(a.nome));
    d.innerHTML = `<div class="trilha">${a.f.map(([n, pt, en]) => `<figure><img src="fotos/${n}.webp" alt="${lang === "pt" ? pt : en}" loading="lazy"><figcaption>${lang === "pt" ? pt : en}</figcaption></figure>`).join("")}</div>
      <button class="v-x" data-fechar aria-label="${u("fechar")}">${ic("x")}</button><button class="v-a" data-passo="-1" aria-label="${u("anterior")}">${ic("chevron-left")}</button><button class="v-p" data-passo="1" aria-label="${u("proxima")}">${ic("chevron-right")}</button>`;
    d.showModal(); const tr = $(".trilha", d); tr.scrollTo({ left: tr.clientWidth * i, behavior: "instant" });
  }
  const passo = n => { const tr = $("#visor .trilha"); tr?.scrollBy({ left: tr.clientWidth * n, behavior: "smooth" }); };

  /* ---------- Copiar a senha do Wi-Fi ---------- */
  async function copiar(bt) {
    const alvo = $(".wifi-senha", bt.closest(".wifi")); let ok = false;
    try { await navigator.clipboard.writeText(GUIA.wifi.senha); ok = true; } catch {}
    if (!ok) { getSelection().selectAllChildren(alvo); try { ok = document.execCommand("copy"); } catch {} }
    bt.textContent = u(ok ? "copiado" : "copieVoce"); clearTimeout(bt.volta); bt.volta = setTimeout(() => { bt.textContent = u("copiar"); }, 2600);
  }

  /* ---------- Eventos ---------- */
  document.addEventListener("click", e => {
    const b = s => e.target.closest(s); let el;
    if (el = b("[data-lang]")) { lang = el.dataset.lang; guarda.por("lang", lang); render(false); }
    else if (el = b("[data-momento]")) { momento = el.dataset.momento; guarda.por("momento", momento); $$("[data-momento]").forEach(m => m.setAttribute("aria-pressed", m === el)); $("#painel").innerHTML = painel(); }
    else if (el = b("[data-copiar]")) copiar(el);
    else if ((el = b(".sol-hoje a")) && el.hash === location.hash) $("#sol").scrollIntoView({ block: "start", behavior: "smooth" });
    else if (b("[data-busca]")) abrirBusca();
    else if (b("[data-fechar]")) b("dialog").close();
    else if (el = b("[data-todas]")) { $(".galeria").classList.add("toda"); el.parentElement.remove(); }
    else if (el = b("[data-visor]")) { const [id, i] = el.dataset.visor.split("|"); abrirVisor(id, +i); }
    else if (el = b("[data-passo]")) passo(+el.dataset.passo);
    else if (b("[data-limpar]")) { feitos.clear(); guarda.por("saida", "[]"); render(false); }
    else if (el = b("#busca [data-res]")) { $("#busca").close(); if (el.hash && el.hash === location.hash && el.host === location.host) render(); }
    else if (e.target.id === "busca") e.target.close();
    else if (el = b("#pular")) { e.preventDefault(); $("#conteudo").focus(); }
  });
  document.addEventListener("change", e => { const i = e.target.dataset?.saida; if (i == null) return;
    e.target.checked ? feitos.add(+i) : feitos.delete(+i); guarda.por("saida", JSON.stringify([...feitos]));
    const n = GUIA.saida.length, fim = feitos.size === n; $(".saida .trilho i").style.width = feitos.size / n * 100 + "%"; $(".saida .progresso p").textContent = fim ? u("pronto") : `${feitos.size} ${u("feito")} ${n}`; $(".saida-topo").classList.toggle("fim", fim); $("[data-limpar]").hidden = !feitos.size; });
  document.addEventListener("keydown", e => {
    if ($("#visor").open && (e.key === "ArrowLeft" || e.key === "ArrowRight")) passo(e.key === "ArrowLeft" ? -1 : 1);
    if (e.key === "/" && !$("dialog[open]")) { e.preventDefault(); abrirBusca(); } });
  addEventListener("hashchange", () => render());
  largo.addEventListener("change", () => render(false));
  render();
})();
