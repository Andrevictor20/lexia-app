"use strict";
/* Lexia — app web offline. Consome window.LEXIA_DATA (../data/dados.js).
   Sem rede: dados locais + localStorage. Lógica pura exportada p/ teste. */

/* ---------- lógica pura (testável em Node) ---------- */
function normalizar(s) {
  return String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function analisarConsulta(consulta) {
  var q = normalizar(consulta).trim();
  var m = q.match(/(?:^|\s)(?:art\.?|artigo)\s*(\d+)\s*[ºo.]?/);
  var numero = m ? m[1] : null;
  var resto = (m ? q.replace(m[0], " ") : q).replace(/\s+/g, " ").trim();
  var termos = resto ? resto.split(" ").filter(function (t) { return t.length > 1; }) : [];
  return { numero: numero, termos: termos };
}
function trecho(texto, termos, raio) {
  raio = raio || 90;
  var norm = normalizar(texto), pos = -1;
  for (var i = 0; i < termos.length; i++) { pos = norm.indexOf(termos[i]); if (pos >= 0) break; }
  if (pos < 0) return texto.slice(0, raio * 2) + (texto.length > raio * 2 ? "…" : "");
  var ini = Math.max(0, pos - raio), fim = Math.min(texto.length, pos + raio);
  return (ini > 0 ? "…" : "") + texto.slice(ini, fim) + (fim < texto.length ? "…" : "");
}
function buscar(dados, consulta, limite) {
  limite = limite || 60;
  var c = analisarConsulta(consulta);
  if (!c.numero && !c.termos.length) return [];
  var resultados = [];
  Object.keys(dados.leis || {}).forEach(function (id) {
    var lei = dados.leis[id];
    var tituloNorm = normalizar(lei.titulo + " " + (lei.apelido || ""));
    var leiCasa = !c.termos.length || c.termos.every(function (t) { return tituloNorm.indexOf(t) >= 0; });
    (lei.artigos || []).forEach(function (art, indice) {
      if (c.numero && String(art.numero).replace(/\D/g, "") !== c.numero) return;
      var textoNorm = normalizar(art.texto);
      var casaTexto = c.termos.length > 0 && c.termos.every(function (t) { return textoNorm.indexOf(t) >= 0; });
      if (c.numero) {
        if (c.termos.length && !leiCasa && !casaTexto) return;
      } else if (!casaTexto && !leiCasa) return;
      var pontos = (c.numero ? 100 : 0) + (casaTexto ? 10 : 0) + (leiCasa ? 5 : 0);
      resultados.push({ leiId: id, leiTitulo: lei.titulo, leiApelido: lei.apelido || lei.titulo,
        numero: art.numero, indice: indice, rotulo: art.rotulo, capitulo: art.capitulo || "",
        trecho: trecho(art.texto, c.termos), pontos: pontos });
    });
  });
  resultados.sort(function (a, b) { return b.pontos - a.pontos; });
  return resultados.slice(0, limite);
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { normalizar: normalizar, analisarConsulta: analisarConsulta, buscar: buscar, trecho: trecho };
}

/* ---------- fallback de exemplo (só se o pacote ainda não existe) ---------- */
var EXEMPLO = {
  manifest: { versao: "exemplo-0", gerado_em: "", fonte: "exemplo",
    leis: [{ id: "exemplo", titulo: "Lei de exemplo (aguardando o pacote de dados)",
      apelido: "Exemplo", fonte_url: "", conferido_em: "", artigos: 2, hash: "", arquivo: "" }] },
  leis: { exemplo: { id: "exemplo", titulo: "Lei de exemplo (aguardando o pacote de dados)",
    apelido: "Exemplo", fonte_url: "", conferido_em: "", artigos: [
      { numero: "1", rotulo: "Art. 1º", capitulo: "Capítulo de exemplo",
        texto: "Texto de exemplo, sem valor legal. Quando o pacote real de leis for gerado em ../data/dados.js, este conteúdo some e entram as leis oficiais conferidas na fonte.", hash: "" },
      { numero: "2", rotulo: "Art. 2º", capitulo: "Capítulo de exemplo",
        texto: "Outro artigo de exemplo para testar busca, salvamento e leitura offline.", hash: "" } ] } }
};

if (typeof document !== "undefined") (function () {
  var DADOS = (typeof window !== "undefined" && window.LEXIA_DATA && window.LEXIA_DATA.leis)
    ? window.LEXIA_DATA : EXEMPLO;
  var ehExemplo = DADOS === EXEMPLO;
  var manifest = DADOS.manifest || { versao: "—", leis: [] };
  var leisLista = (manifest.leis && manifest.leis.length)
    ? manifest.leis.map(function (m) { return DADOS.leis[m.id] || m; }).filter(Boolean)
    : Object.keys(DADOS.leis).map(function (k) { return DADOS.leis[k]; });

  /* estado persistido */
  function ler(chave, padrao) {
    try { var v = localStorage.getItem("lexia:" + chave); return v ? JSON.parse(v) : padrao; }
    catch (e) { return padrao; }
  }
  function gravar(chave, valor) {
    try { localStorage.setItem("lexia:" + chave, JSON.stringify(valor)); } catch (e) {}
  }
  var salvos = ler("salvos", []);          // [{leiId,numero,em}]
  var lidos = ler("lidos", []);            // [{leiId,numero,em}]
  var ultima = ler("ultima", null);        // {leiId,numero}
  var revisados = ler("revisados", {});    // {"AAAA-MM-DD": ["leiId:numero"]}
  var hoje = new Date().toISOString().slice(0, 10);

  var tela = "inicio";                     // inicio|leis|estudar|salvos|leitor|busca
  var leiAtual = null, artigoAtual = null, termosDestaque = [];
  var janela = { ini: 0, fim: 80 };        // artigos renderizados no leitor
  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var conteudo = document.getElementById("conteudo");
  var tabbar = document.getElementById("tabbar");
  var folha = document.getElementById("folha");
  var veu = document.getElementById("veu");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function dataBR(iso) {
    if (!iso) return "—";
    var p = String(iso).slice(0, 10).split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
  }
  function leiPorId(id) { return DADOS.leis[id] || null; }
  function artigoPorNumero(lei, numero) {
    return (lei.artigos || []).find(function (a) { return String(a.numero) === String(numero); }) || null;
  }
  function artigoGuardado(lei, item) {
    if (!lei) return null;
    if (item.indice != null && lei.artigos[item.indice]) return lei.artigos[item.indice];
    return artigoPorNumero(lei, item.numero);
  }
  function mesmoArtigo(a, leiId, indice) {
    return a.leiId === leiId && a.indice === indice;
  }
  function estaSalvo(leiId, indice) {
    return salvos.some(function (s) { return mesmoArtigo(s, leiId, indice); });
  }
  function alternarSalvo(leiId, indice) {
    var lei = leiPorId(leiId), art = lei && lei.artigos[indice];
    if (estaSalvo(leiId, indice)) {
      salvos = salvos.filter(function (s) { return !mesmoArtigo(s, leiId, indice); });
    } else if (art) salvos.unshift({ leiId: leiId, numero: String(art.numero), indice: indice, em: Date.now() });
    gravar("salvos", salvos);
  }
  function registrarLeitura(leiId, indice) {
    var lei = leiPorId(leiId), art = lei && lei.artigos[indice];
    if (!art) return;
    ultima = { leiId: leiId, numero: String(art.numero), indice: indice }; gravar("ultima", ultima);
    lidos = lidos.filter(function (l) { return !mesmoArtigo(l, leiId, indice); });
    lidos.unshift({ leiId: leiId, numero: String(art.numero), indice: indice, em: Date.now() });
    gravar("lidos", lidos.slice(0, 200));
  }

  var ICONES = {
    inicio: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9z"/></svg>',
    leis: '<svg viewBox="0 0 24 24"><path d="M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z"/><path d="M4 18a2 2 0 0 1 2-2h13"/></svg>',
    estudar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    salvos: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21V3z"/></svg>',
    busca: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>',
    voltar: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    lista: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>',
    selo: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3.2 8.4-7 10-3.8-1.6-7-5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',
    remover: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  var ABAS = [
    { id: "inicio", nome: "Início" }, { id: "leis", nome: "Leis" },
    { id: "estudar", nome: "Estudar" }, { id: "salvos", nome: "Salvos" }
  ];
  function renderTabbar() {
    tabbar.innerHTML = ABAS.map(function (a) {
      var ativa = tela === a.id || (tela === "leitor" && a.id === "leis") || (tela === "busca" && a.id === "inicio");
      return '<button class="tab" data-aba="' + a.id + '"' + (ativa ? ' aria-current="page"' : "") + ">" +
        ICONES[a.id] + "<span>" + a.nome + "</span></button>";
    }).join("");
    tabbar.querySelectorAll("[data-aba]").forEach(function (b) {
      b.addEventListener("click", function () { ir(b.dataset.aba); });
    });
  }

  function provaHTML(lei) {
    if (ehExemplo) return '<div class="prova">' + ICONES.selo +
      "<span>Conteúdo de <strong>exemplo</strong>. O pacote real de leis ainda não foi gerado.</span></div>";
    var fonte = lei && lei.fonte_url
      ? 'Fonte oficial: <a href="' + esc(lei.fonte_url) + '" target="_blank" rel="noopener">' + esc(lei.fonte_url) + "</a>. "
      : "";
    var conferido = lei && lei.conferido_em ? "Conferido em " + dataBR(lei.conferido_em) + ". " : "";
    return '<div class="prova">' + ICONES.selo + "<span>" + fonte + conferido +
      "Pacote versão " + esc(manifest.versao) +
      (manifest.gerado_em ? ", gerado em " + dataBR(manifest.gerado_em) : "") +
      ". Funciona offline.</span></div>";
  }
  function cartaoLei(lei) {
    var total = (lei.artigos || []).length;
    return '<button class="cartao" data-lei="' + esc(lei.id) + '">' +
      '<span class="rotulo">' + esc(lei.apelido || "Lei") + "</span>" +
      '<span class="nome">' + esc(lei.titulo) + "</span>" +
      '<span class="meta">' + total + (total === 1 ? " artigo" : " artigos") +
      (lei.conferido_em ? " · conferido em " + dataBR(lei.conferido_em) : "") + "</span></button>";
  }
  function ligarCartoesLei(raiz) {
    raiz.querySelectorAll("[data-lei]").forEach(function (b) {
      b.addEventListener("click", function () { abrirLei(b.dataset.lei); });
    });
  }
  function buscaHTML() {
    return '<form class="busca" id="form-busca" role="search">' + ICONES.busca +
      '<input id="campo-busca" type="search" placeholder="Buscar na lei: dignidade, art. 5…" aria-label="Buscar nas leis">' +
      '<button type="submit">Buscar</button></form>' +
      '<p class="dica">Sem acento também funciona. Ex.: “constituicao”, “art 6”.</p>';
  }
  function ligarBusca() {
    var form = document.getElementById("form-busca");
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = document.getElementById("campo-busca").value.trim();
      if (q) mostrarBusca(q);
    });
  }

  /* ---------- telas ---------- */
  function telaInicio() {
    var html = '<section class="tela"><h1 class="titulo">A lei, <span class="marca">direto</span> no artigo.</h1>' +
      '<p class="subtitulo">Legislação principal offline, conferida na fonte oficial.</p>' + buscaHTML();
    if (ultima && leiPorId(ultima.leiId)) {
      var lei = leiPorId(ultima.leiId), art = artigoGuardado(lei, ultima);
      if (art) html += '<h2 class="secao-titulo">Continue de onde parou</h2>' +
        '<button class="cartao" id="continuar"><span class="rotulo">' + esc(lei.apelido || lei.titulo) + "</span>" +
        '<span class="nome">' + esc(art.rotulo || ("Art. " + art.numero)) + "</span>" +
        '<span class="meta">' + esc(trecho(art.texto, [], 70)) + "</span></button>";
    }
    html += '<h2 class="secao-titulo">Leis do pacote</h2><div class="grade">' +
      leisLista.map(cartaoLei).join("") + "</div>" + provaHTML(leisLista[0]) + "</section>";
    conteudo.innerHTML = html;
    ligarBusca(); ligarCartoesLei(conteudo);
    var cont = document.getElementById("continuar");
    if (cont) cont.addEventListener("click", function () { abrirLei(ultima.leiId, ultima.indice); });
  }

  function telaLeis() {
    conteudo.innerHTML = '<section class="tela"><h1 class="titulo">Leis do <span class="marca">pacote</span></h1>' +
      '<p class="subtitulo">' + leisLista.length + (leisLista.length === 1 ? " lei" : " leis") +
      ", texto oficial completo, sem precisar de internet.</p>" +
      '<h2 class="secao-titulo">Todas</h2><div class="grade">' + leisLista.map(cartaoLei).join("") +
      "</div>" + provaHTML(leisLista[0]) + "</section>";
    ligarCartoesLei(conteudo);
  }

  function filaDoDia() {
    var vistos = {}, fila = [];
    salvos.concat(lidos).forEach(function (item) {
      var chave = item.leiId + ":" + item.indice;
      if (vistos[chave] || !leiPorId(item.leiId)) return;
      vistos[chave] = true; fila.push(item);
    });
    return fila.slice(0, 20);
  }
  function telaEstudar() {
    var fila = filaDoDia();
    var feitos = revisados[hoje] || [];
    var html = '<section class="tela"><h1 class="titulo">Fila do <span class="marca">dia</span></h1>' +
      '<p class="subtitulo">Revisão dos artigos que você salvou e leu. O modo estudo completo (trilha, questões, simulado) chega em sprint futura.</p>';
    if (!fila.length) {
      html += '<div class="estado-vazio"><p class="nome">Nada para revisar ainda</p>' +
        "<p>Salve um artigo no leitor e ele entra na sua fila de revisão.</p>" +
        '<button id="ir-leis">Ver as leis</button></div>';
    } else {
      html += '<h2 class="secao-titulo">Revisar hoje · ' + feitos.filter(function (c) {
        return fila.some(function (f) { return f.leiId + ":" + f.indice === c; });
      }).length + " de " + fila.length + "</h2>" + fila.map(function (item) {
        var lei = leiPorId(item.leiId), art = artigoGuardado(lei, item);
        if (!art) return "";
        var chave = item.leiId + ":" + item.indice, feito = feitos.indexOf(chave) >= 0;
        return '<div class="linha-item' + (feito ? " feito" : "") + '">' +
          '<button class="revisado" data-revisar="' + esc(chave) + '" aria-pressed="' + feito +
          '" aria-label="Marcar como revisado">' + (feito ? ICONES.check : "") + "</button>" +
          '<button class="corpo" data-abrir="' + esc(item.leiId) + "|" + esc(item.indice) + '" style="text-align:left">' +
          '<span class="nome">' + esc(lei.apelido || lei.titulo) + " · " + esc(art.rotulo || ("Art. " + art.numero)) + "</span>" +
          '<span class="meta">' + esc(trecho(art.texto, [], 60)) + "</span></button></div>";
      }).join("");
    }
    conteudo.innerHTML = html + "</section>";
    var irLeis = document.getElementById("ir-leis");
    if (irLeis) irLeis.addEventListener("click", function () { ir("leis"); });
    conteudo.querySelectorAll("[data-abrir]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.dataset.abrir.split("|"); abrirLei(p[0], Number(p[1]));
      });
    });
    conteudo.querySelectorAll("[data-revisar]").forEach(function (b) {
      b.addEventListener("click", function () {
        var lista = revisados[hoje] || [], chave = b.dataset.revisar;
        revisados[hoje] = lista.indexOf(chave) >= 0
          ? lista.filter(function (c) { return c !== chave; }) : lista.concat(chave);
        gravar("revisados", revisados); telaEstudar();
      });
    });
  }

  function telaSalvos() {
    var html = '<section class="tela"><h1 class="titulo">Artigos <span class="marca">salvos</span></h1>' +
      '<p class="subtitulo">Guardados neste aparelho, disponíveis offline.</p>';
    if (!salvos.length) {
      html += '<div class="estado-vazio"><p class="nome">Nenhum artigo salvo</p>' +
        "<p>No leitor, toque no marcador de um artigo para guardá-lo aqui.</p>" +
        '<button id="ir-leis">Ver as leis</button></div>';
    } else {
      html += '<h2 class="secao-titulo">' + salvos.length + (salvos.length === 1 ? " artigo" : " artigos") + "</h2>" +
        salvos.map(function (s) {
          var lei = leiPorId(s.leiId), art = artigoGuardado(lei, s);
          if (!art) return "";
          return '<div class="linha-item"><button class="corpo" data-abrir="' + esc(s.leiId) + "|" + esc(s.indice) +
            '" style="text-align:left"><span class="nome">' + esc(lei.apelido || lei.titulo) + " · " +
            esc(art.rotulo || ("Art. " + art.numero)) + '</span><span class="meta">' +
            esc(trecho(art.texto, [], 60)) + '</span></button>' +
            '<button class="remover" data-remover="' + esc(s.leiId) + "|" + esc(s.indice) +
            '" aria-label="Remover dos salvos">' + ICONES.remover + "</button></div>";
        }).join("");
    }
    conteudo.innerHTML = html + "</section>";
    var irLeis = document.getElementById("ir-leis");
    if (irLeis) irLeis.addEventListener("click", function () { ir("leis"); });
    conteudo.querySelectorAll("[data-abrir]").forEach(function (b) {
      b.addEventListener("click", function () { var p = b.dataset.abrir.split("|"); abrirLei(p[0], Number(p[1])); });
    });
    conteudo.querySelectorAll("[data-remover]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.dataset.remover.split("|"); alternarSalvo(p[0], Number(p[1])); telaSalvos();
      });
    });
  }

  function destacarTexto(texto, termos) {
    var seguro = esc(texto);
    if (!termos.length) return seguro;
    var norm = normalizar(texto), marcas = [];
    termos.forEach(function (t) {
      var pos = 0;
      while ((pos = norm.indexOf(t, pos)) >= 0) { marcas.push([pos, pos + t.length]); pos += t.length; }
    });
    if (!marcas.length) return seguro;
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    var saida = "", cursor = 0;
    marcas.forEach(function (m) {
      if (m[0] < cursor) return;
      saida += esc(texto.slice(cursor, m[0])) + "<mark>" + esc(texto.slice(m[0], m[1])) + "</mark>";
      cursor = m[1];
    });
    return saida + esc(texto.slice(cursor));
  }

  function artigoHTML(lei, art, indice) {
    var salvo = estaSalvo(lei.id, indice);
    return '<article class="artigo" id="art-' + indice + '" data-indice="' + indice + '">' +
      '<div class="cabeca"><div><p class="numero">' + esc(art.rotulo || ("Art. " + art.numero)) + "</p>" +
      (art.capitulo ? '<p class="capitulo">' + esc(art.capitulo) + "</p>" : "") + "</div>" +
      '<button class="salvar" data-salvar="' + indice + '" aria-pressed="' + salvo +
      '" aria-label="' + (salvo ? "Remover dos salvos" : "Salvar artigo") + '">' + ICONES.salvos + "</button></div>" +
      '<p class="texto">' + destacarTexto(art.texto, termosDestaque) + "</p></article>";
  }

  function abrirLei(leiId, indice, termos) {
    var lei = leiPorId(leiId);
    if (!lei) return;
    leiAtual = lei; tela = "leitor";
    termosDestaque = termos || [];
    var artigos = lei.artigos || [];
    var alvo = indice != null && artigos[indice] ? indice : -1;
    janela = alvo >= 0
      ? { ini: Math.max(0, alvo - 10), fim: Math.min(artigos.length, alvo + 60) }
      : { ini: 0, fim: Math.min(artigos.length, 80) };
    artigoAtual = alvo >= 0 ? artigos[alvo] : (artigos[0] || null);
    renderLeitor();
    if (alvo >= 0) {
      registrarLeitura(leiId, alvo);
      requestAnimationFrame(function () { rolarAteArtigo(alvo, true); });
    } else window.scrollTo(0, 0);
  }

  function renderLeitor() {
    var lei = leiAtual, artigos = lei.artigos || [];
    var html = '<section class="tela"><div class="leitor-topo">' +
      '<button class="botao-icone" id="voltar" aria-label="Voltar para Leis">' + ICONES.voltar + "</button>" +
      '<span class="onde">' + esc(lei.apelido || "Lei") + "</span>" +
      '<span style="flex:1"></span>' +
      '<button class="botao-icone" id="sumario" aria-label="Sumário da lei">' + ICONES.lista + "</button></div>" +
      '<h1 class="titulo" style="font-size:26px">' + esc(lei.titulo) + "</h1>" + provaHTML(lei);
    if (janela.ini > 0) html += '<button class="carregar-mais" id="antes">Artigos anteriores</button>';
    html += artigos.slice(janela.ini, janela.fim).map(function (a, i) { return artigoHTML(lei, a, janela.ini + i); }).join("");
    if (janela.fim < artigos.length) html += '<button class="carregar-mais" id="depois">Continuar lendo (' +
      (artigos.length - janela.fim) + " artigos restantes)</button>";
    conteudo.innerHTML = html + "</section>";
    renderTabbar();
    document.getElementById("voltar").addEventListener("click", function () { ir("leis"); });
    document.getElementById("sumario").addEventListener("click", abrirSumario);
    var antes = document.getElementById("antes"), depois = document.getElementById("depois");
    if (antes) antes.addEventListener("click", function () {
      janela.ini = Math.max(0, janela.ini - 60); renderLeitor();
    });
    if (depois) depois.addEventListener("click", function () {
      janela.fim = Math.min(artigos.length, janela.fim + 80); renderLeitor();
    });
    conteudo.querySelectorAll("[data-salvar]").forEach(function (b) {
      b.addEventListener("click", function () {
        alternarSalvo(lei.id, Number(b.dataset.salvar));
        var salvo = estaSalvo(lei.id, Number(b.dataset.salvar));
        b.setAttribute("aria-pressed", salvo);
        b.setAttribute("aria-label", salvo ? "Remover dos salvos" : "Salvar artigo");
      });
    });
    observarArtigos();
  }

  var observador = null;
  function observarArtigos() {
    if (observador) observador.disconnect();
    if (!("IntersectionObserver" in window)) return;
    observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting && leiAtual) {
          artigoAtual = leiAtual.artigos[Number(e.target.dataset.indice)] || artigoAtual;
          registrarLeitura(leiAtual.id, Number(e.target.dataset.indice));
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    conteudo.querySelectorAll(".artigo").forEach(function (el) { observador.observe(el); });
  }

  function rolarAteArtigo(indice, destacar) {
    var el = document.getElementById("art-" + indice);
    if (!el) return;
    el.scrollIntoView({ behavior: reduzMovimento ? "auto" : "smooth", block: "start" });
    if (destacar) {
      el.classList.remove("destacado"); void el.offsetWidth; el.classList.add("destacado");
    }
  }

  function mostrarBusca(consulta) {
    tela = "busca";
    var resultados = buscar(DADOS, consulta);
    var termos = analisarConsulta(consulta).termos;
    var html = '<section class="tela"><div class="leitor-topo">' +
      '<button class="botao-icone" id="voltar" aria-label="Voltar">' + ICONES.voltar + "</button>" +
      '<span class="onde">Busca</span></div>' +
      '<h1 class="titulo" style="font-size:26px">“' + esc(consulta) + '”</h1>' +
      '<p class="subtitulo">' + resultados.length +
      (resultados.length === 1 ? " artigo encontrado" : " artigos encontrados") + " no pacote offline.</p>";
    if (!resultados.length) {
      html += '<div class="estado-vazio"><p class="nome">Nada encontrado</p>' +
        "<p>Tente outra palavra, sem acento, ou o número: “art 5”.</p></div>";
    } else {
      html += '<h2 class="secao-titulo">Resultados</h2>' + resultados.map(function (r) {
        return '<button class="resultado" data-resultado="' + esc(r.leiId) + "|" + esc(r.indice) + '">' +
          '<span class="onde">' + esc(r.leiApelido) + " · " + esc(r.rotulo || ("Art. " + r.numero)) + "</span>" +
          (r.capitulo ? '<span class="meta" style="display:block;font-size:12px;color:var(--tinta-3)">' + esc(r.capitulo) + "</span>" : "") +
          '<span class="trecho">' + destacarTexto(r.trecho, termos) + "</span></button>";
      }).join("");
    }
    conteudo.innerHTML = html + "</section>";
    renderTabbar(); window.scrollTo(0, 0);
    document.getElementById("voltar").addEventListener("click", function () { ir("inicio"); });
    conteudo.querySelectorAll("[data-resultado]").forEach(function (b) {
      b.addEventListener("click", function () {
        var p = b.dataset.resultado.split("|"); abrirLei(p[0], Number(p[1]), termos);
      });
    });
  }

  /* ---------- folhas: sumário e spark ---------- */
  function abrirFolha(html) {
    folha.innerHTML = '<div class="alca"></div>' + html;
    folha.hidden = false; veu.hidden = false;
  }
  function fecharFolha() { folha.hidden = true; veu.hidden = true; }
  veu.addEventListener("click", fecharFolha);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") fecharFolha(); });

  function abrirSumario() {
    var lei = leiAtual; if (!lei) return;
    var grupos = [], atual = null;
    (lei.artigos || []).forEach(function (a, indice) {
      var cap = a.capitulo || "Artigos";
      if (!atual || atual.capitulo !== cap) { atual = { capitulo: cap, artigos: [] }; grupos.push(atual); }
      atual.artigos.push({ art: a, indice: indice });
    });
    abrirFolha('<p class="contexto">Sumário</p><h2 id="folha-titulo">' + esc(lei.apelido || lei.titulo) + "</h2>" +
      grupos.map(function (g) {
        return '<p class="sumario-capitulo">' + esc(g.capitulo) + '</p><div class="sumario-grade">' +
          g.artigos.map(function (item) {
            return '<button data-ir-artigo="' + item.indice + '">' + esc(item.art.rotulo || ("Art. " + item.art.numero)) + "</button>";
          }).join("") + "</div>";
      }).join(""));
    folha.querySelectorAll("[data-ir-artigo]").forEach(function (b) {
      b.addEventListener("click", function () {
        fecharFolha(); termosDestaque = []; abrirLei(lei.id, Number(b.dataset.irArtigo));
      });
    });
  }

  function contextoSpark() {
    if (tela === "leitor" && leiAtual && artigoAtual) return {
      rotulo: (leiAtual.apelido || leiAtual.titulo) + " · " + (artigoAtual.rotulo || ("Art. " + artigoAtual.numero)),
      texto: "Aqui a IA vai explicar este artigo em linguagem simples, mostrar onde ele se aplica e citar a fonte oficial — sempre a partir do texto que você está lendo, sem inventar lei." };
    if (tela === "estudar") return { rotulo: "Estudar",
      texto: "Aqui a IA vai montar sua fila do dia e corrigir questões ligadas ao artigo, no modo estudo OAB/concurso." };
    if (tela === "salvos") return { rotulo: "Salvos",
      texto: "Aqui a IA vai resumir e relacionar os artigos que você salvou." };
    if (tela === "leis") return { rotulo: "Leis",
      texto: "Aqui a IA vai ajudar a encontrar a lei certa para a sua situação e pousar no artigo exato." };
    return { rotulo: "Início",
      texto: "Aqui a IA vai responder a partir das leis do pacote, citando o artigo exato e a fonte oficial." };
  }
  document.getElementById("spark").addEventListener("click", function () {
    var c = contextoSpark();
    abrirFolha('<p class="contexto">' + esc(c.rotulo) + '</p><h2 id="folha-titulo">Assistente da Lexia</h2>' +
      "<p>" + esc(c.texto) + "</p>" +
      "<p><strong>Honestidade:</strong> a IA ainda não está ligada — entra em sprint futura. Nada aqui finge resposta.</p>" +
      '<p class="cota">Cota ilustrativa do plano gratuito: 20 perguntas por dia. O saldo aparece só aqui, sem poluir as telas.</p>' +
      '<button class="acao-futura" disabled>Perguntar — em breve</button>');
  });

  function ir(destino) {
    tela = destino; termosDestaque = [];
    if (destino === "inicio") telaInicio();
    else if (destino === "leis") telaLeis();
    else if (destino === "estudar") telaEstudar();
    else if (destino === "salvos") telaSalvos();
    renderTabbar(); window.scrollTo(0, 0);
  }
  ir("inicio");
})();
