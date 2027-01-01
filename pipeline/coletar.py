#!/usr/bin/env python3
"""Pipeline de leis da Lexia (Sprint 0).

Busca o texto compilado de leis na fonte oficial (Planalto), quebra por
artigo, calcula hash SHA-256 por artigo e gera um pacote versionado em
``data/`` (manifest.json + leis/<id>.json + dados.js para abrir offline
via file://, sem fetch).

Regras de confiança:
- Só fonte oficial (planalto.gov.br). Nunca inventa texto de lei.
- Texto riscado no HTML oficial (<strike>) é redação revogada: fica fora.
- Quarentena: se o parse vier quebrado/divergente (sem artigos, abaixo
  do mínimo esperado da lei, queda brusca vs. pacote anterior ou erro de
  rede), o resultado suspeito vai para ``data/quarentena/`` com o motivo
  e o pacote bom anterior fica intacto (manifest, leis e dados.js).

Uso:
    python3 pipeline/coletar.py            # coleta as leis cadastradas
    python3 pipeline/coletar.py --only cdc # só uma lei (id)

Somente biblioteca padrão do Python 3. Sem dependências.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from pathlib import Path

# ---------------------------------------------------------------- leis ---

LEIS = [
    {
        "id": "constituicao-federal",
        "titulo": "Constituição da República Federativa do Brasil de 1988",
        "apelido": "Constituição Federal",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
        # Corpo principal (250 arts. + letras) + ADCT (numeração reinicia).
        "minimo_esperado": 300,
    },
    {
        "id": "cdc",
        "titulo": "Lei nº 8.078, de 11 de setembro de 1990",
        "apelido": "Código de Defesa do Consumidor",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm",
        "minimo_esperado": 100,
    },
]

FONTE_NOME = "Planalto (planalto.gov.br)"

# O Planalto derruba a conexão para User-Agent fora do padrão de navegador
# (testado em 2026-12-31: "LexiaPipeline/0.1" puro -> conexão fechada sem
# resposta). Usamos o prefixo de compatibilidade padrão e nos identificamos
# honestamente no restante da string.
USER_AGENT = (
    "Mozilla/5.0 (compatible; LexiaPipeline/0.1; "
    "coleta de texto oficial do Planalto para o app Lexia)"
)

# Queda de artigos maior que isto vs. pacote anterior = divergência.
QUEDA_MAXIMA = 0.20


def agora() -> datetime:
    try:
        from zoneinfo import ZoneInfo

        return datetime.now(ZoneInfo("America/Fortaleza"))
    except Exception:
        return datetime.now(timezone(timedelta(hours=-3)))


# --------------------------------------------------------------- coleta ---


class ErroColeta(Exception):
    """Falha ao buscar a lei na fonte (rede, HTTP, bloqueio)."""


def buscar_html(url: str, timeout: int = 30, tentativas: int = 3) -> str:
    """Busca a página oficial com timeout e retry curto. Levanta ErroColeta."""
    ultimo_erro: Exception | None = None
    for tentativa in range(1, tentativas + 1):
        try:
            req = urllib.request.Request(
                url,
                headers={"User-Agent": USER_AGENT, "Accept": "text/html"},
            )
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                bruto = resp.read()
                charset = resp.headers.get_content_charset()
            return _decodificar(bruto, charset)
        except (urllib.error.URLError, OSError, TimeoutError) as exc:
            ultimo_erro = exc
            if tentativa < tentativas:
                time.sleep(1.5 * tentativa)
    raise ErroColeta(f"{type(ultimo_erro).__name__}: {ultimo_erro}")


def _decodificar(bruto: bytes, charset: str | None) -> str:
    # Páginas do Planalto vêm em windows-1252 e sem charset no cabeçalho.
    for codificacao in [charset, "utf-8", "windows-1252"]:
        if not codificacao:
            continue
        try:
            return bruto.decode(codificacao)
        except (UnicodeDecodeError, LookupError):
            continue
    return bruto.decode("windows-1252", errors="replace")


# ---------------------------------------------------------------- parse ---


class _ExtratorParagrafos(HTMLParser):
    """Extrai os <p> da página, ignorando script/style e texto riscado.

    No HTML compilado do Planalto, redação revogada vem dentro de
    <strike>; ela não entra no pacote (vale só o texto vigente).
    """

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.paragrafos: list[str] = []
        self._atual: list[str] | None = None
        self._riscado = 0
        self._ignorar = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self._ignorar += 1
        elif tag == "strike":
            self._riscado += 1
        elif tag == "p":
            self._atual = []
        elif tag == "br" and self._atual is not None:
            self._atual.append(" ")

    def handle_endtag(self, tag):
        if tag in ("script", "style") and self._ignorar:
            self._ignorar -= 1
        elif tag == "strike" and self._riscado:
            self._riscado -= 1
        elif tag == "p" and self._atual is not None:
            texto = normalizar_espacos("".join(self._atual))
            if texto:
                self.paragrafos.append(texto)
            self._atual = None

    def handle_data(self, data):
        if self._atual is not None and not self._riscado and not self._ignorar:
            self._atual.append(data)


def normalizar_espacos(texto: str) -> str:
    texto = unicodedata.normalize("NFC", texto)
    texto = texto.replace("\xa0", " ")
    return re.sub(r"\s+", " ", texto).strip()


# "Art. 1º ...", "Art. 10. ...", "Art. 103-A. ...", "Art. 60.Nos..." (sem espaço)
_RE_ARTIGO = re.compile(
    r"^Art\.?\s*(\d+(?:-[A-Za-z])?)\s*[º°]?\s*\.?\s*(.*)$", re.DOTALL
)
_RE_TITULO = re.compile(r"^T[IÍ]TULO\s+([IVXLCDM]+|\d+)\b\s*[-–—.]?\s*(.*)$", re.I)
_RE_CAPITULO = re.compile(r"^CAP[IÍ]TULO\s+([IVXLCDM]+|\d+)\b\s*[-–—.]?\s*(.*)$", re.I)
_RE_SECAO = re.compile(
    r"^(SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O)\s+([IVXLCDM]+|\d+)\b\s*[-–—.]?\s*(.*)$", re.I
)
_RE_ADCT = re.compile(
    r"^ATO DAS DISPOSI[ÇC][ÕO]ES CONSTITUCIONAIS TRANSIT[ÓO]RIAS\.?$", re.I
)
# Fim do texto normativo: assinatura/data e nota de rodapé do Planalto.
_RE_FECHO = re.compile(
    r"^(Bras[íi]lia,\s|Este texto n[ãa]o substitui)", re.I
)


def _rotulo(numero: str) -> str:
    base = numero.split("-")[0]
    if base.isdigit() and int(base) <= 9 and "-" not in numero:
        return f"Art. {numero}º"
    return f"Art. {numero}"


def _juntar_cabecalho(rotulo: str, resto: str) -> str:
    resto = resto.strip(" -–—.")
    return f"{rotulo} — {resto}" if resto else rotulo


def parse_artigos(html_texto: str) -> list[dict]:
    """Quebra o HTML oficial em artigos.

    Retorna [{numero, rotulo, capitulo, texto, hash}]. ``texto`` é o caput
    (sem o prefixo "Art. N") seguido dos parágrafos/incisos, separados por
    linha em branco. ``capitulo`` junta título/capítulo/seção vigentes
    (ou o ADCT, cuja numeração reinicia na Constituição); None se não há.
    """
    extrator = _ExtratorParagrafos()
    extrator.feed(html_texto)
    paragrafos = extrator.paragrafos

    artigos: list[dict] = []
    atual: dict | None = None
    titulo = capitulo = secao = None
    adct = False
    aguardando_subtitulo: list | None = None  # [nivel, rotulo_base]
    ignorando_fecho = False

    def fechar():
        nonlocal atual
        if atual is not None:
            atual["texto"] = "\n\n".join(atual.pop("_partes")).strip()
            atual["hash"] = hash_texto(atual["texto"])
            artigos.append(atual)
            atual = None

    def cabecalho_atual():
        if adct:
            return "Ato das Disposições Constitucionais Transitórias (ADCT)"
        partes = [p for p in (titulo, capitulo, secao) if p]
        return " · ".join(partes) if partes else None

    for paragrafo in paragrafos:
        # Subtítulo de título/capítulo/seção vem no parágrafo seguinte
        # (ex.: "TÍTULO I" / "Dos Princípios Fundamentais").
        if aguardando_subtitulo is not None:
            nivel, base = aguardando_subtitulo
            aguardando_subtitulo = None
            if not _RE_ARTIGO.match(paragrafo) and not _eh_cabecalho(paragrafo):
                valor = _juntar_cabecalho(base, paragrafo)
                if nivel == "titulo":
                    titulo, capitulo, secao = valor, None, None
                elif nivel == "capitulo":
                    capitulo, secao = valor, None
                else:
                    secao = valor
                continue

        if _RE_ADCT.match(paragrafo) and artigos:
            fechar()
            adct = True
            titulo = capitulo = secao = None
            ignorando_fecho = False
            continue

        m = _RE_TITULO.match(paragrafo)
        if m and _parece_cabecalho(paragrafo):
            fechar()
            adct = False
            ignorando_fecho = False
            base = f"TÍTULO {m.group(1).upper()}"
            if m.group(2).strip():
                titulo, capitulo, secao = _juntar_cabecalho(base, m.group(2)), None, None
            else:
                aguardando_subtitulo = ["titulo", base]
            continue

        m = _RE_CAPITULO.match(paragrafo)
        if m and _parece_cabecalho(paragrafo):
            fechar()
            ignorando_fecho = False
            base = f"CAPÍTULO {m.group(1).upper()}"
            if m.group(2).strip():
                capitulo, secao = _juntar_cabecalho(base, m.group(2)), None
            else:
                aguardando_subtitulo = ["capitulo", base]
            continue

        m = _RE_SECAO.match(paragrafo)
        if m and _parece_cabecalho(paragrafo):
            fechar()
            ignorando_fecho = False
            nome = "SUBSEÇÃO" if m.group(1).lower().startswith("sub") else "SEÇÃO"
            base = f"{nome} {m.group(2).upper()}"
            if m.group(3).strip():
                secao = _juntar_cabecalho(base, m.group(3))
            else:
                aguardando_subtitulo = ["secao", base]
            continue

        m = _RE_ARTIGO.match(paragrafo)
        if m:
            fechar()
            ignorando_fecho = False
            numero = m.group(1).upper()
            caput = normalizar_espacos(m.group(2))
            atual = {
                "numero": numero,
                "rotulo": _rotulo(numero),
                "capitulo": cabecalho_atual(),
                "_partes": [caput] if caput else [],
            }
            continue

        if _RE_FECHO.match(paragrafo):
            fechar()
            ignorando_fecho = True
            continue

        if atual is not None and not ignorando_fecho:
            atual["_partes"].append(paragrafo)
        # Fora de artigo (preâmbulo, links, assinatura): não entra.

    fechar()
    return artigos


def _eh_cabecalho(paragrafo: str) -> bool:
    return bool(
        _RE_TITULO.match(paragrafo)
        or _RE_CAPITULO.match(paragrafo)
        or _RE_SECAO.match(paragrafo)
        or _RE_ADCT.match(paragrafo)
    )


def _parece_cabecalho(paragrafo: str) -> bool:
    """Evita confundir menção em texto corrido com cabeçalho de verdade.

    Cabeçalho do Planalto é curto; parágrafo de artigo que cita
    "capítulo II ..." no meio de frase longa não pode virar cabeçalho.
    """
    return len(paragrafo) <= 160


def hash_texto(texto: str) -> str:
    """SHA-256 do texto normalizado (NFC, espaços colapsados por linha)."""
    linhas = [normalizar_espacos(l) for l in texto.split("\n")]
    normalizado = "\n".join(l for l in linhas if l)
    return hashlib.sha256(normalizado.encode("utf-8")).hexdigest()


def hash_conjunto(artigos: list[dict]) -> str:
    junto = "\n".join(a["hash"] for a in artigos)
    return hashlib.sha256(junto.encode("utf-8")).hexdigest()


# ----------------------------------------------------------- quarentena ---


def validar(lei: dict, artigos: list[dict], anterior: dict | None) -> str | None:
    """Retorna o motivo da quarentena, ou None se o parse está são."""
    if not artigos:
        return "nenhum artigo encontrado no HTML da fonte (parse vazio)"
    minimo = lei.get("minimo_esperado", 1)
    if len(artigos) < minimo:
        return (
            f"artigos abaixo do mínimo esperado: {len(artigos)} < {minimo}"
        )
    vazios = [a["rotulo"] for a in artigos if not a["texto"]]
    if vazios:
        return f"artigos sem texto: {', '.join(vazios[:5])}"
    if anterior and anterior.get("artigos"):
        antes = anterior["artigos"]
        if len(artigos) < antes * (1 - QUEDA_MAXIMA):
            return (
                f"queda brusca vs. pacote anterior: {antes} -> {len(artigos)} "
                f"artigos (limite de queda {int(QUEDA_MAXIMA * 100)}%)"
            )
    return None


def gravar_quarentena(data_dir: Path, lei: dict, motivo: str, detalhe: dict) -> Path:
    pasta = data_dir / "quarentena"
    pasta.mkdir(parents=True, exist_ok=True)
    carimbo = agora().strftime("%Y%m%d-%H%M%S")
    caminho = pasta / f"{carimbo}-{lei['id']}.json"
    registro = {
        "lei": lei["id"],
        "titulo": lei["titulo"],
        "fonte_url": lei["fonte_url"],
        "motivo": motivo,
        "registrado_em": agora().isoformat(timespec="seconds"),
        **detalhe,
    }
    caminho.write_text(
        json.dumps(registro, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return caminho


# -------------------------------------------------------------- pacote ---


def _ler_manifest(data_dir: Path) -> dict | None:
    caminho = data_dir / "manifest.json"
    if not caminho.exists():
        return None
    try:
        return json.loads(caminho.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return None


def _versao(anterior: dict | None, mudou: bool) -> tuple[str, str]:
    """(versao, gerado_em). Sem mudança, mantém versão e data anteriores."""
    hoje = agora()
    if anterior and not mudou:
        return anterior["versao"], anterior["gerado_em"]
    base = hoje.strftime("%Y.%m.%d")
    sequencia = 1
    if anterior and anterior.get("versao", "").startswith(base + "-"):
        try:
            sequencia = int(anterior["versao"].rsplit("-", 1)[1]) + 1
        except ValueError:
            sequencia = 1
    return f"{base}-{sequencia}", hoje.isoformat(timespec="seconds")


def _gravar_atomico(caminho: Path, conteudo: str) -> None:
    caminho.parent.mkdir(parents=True, exist_ok=True)
    temporario = caminho.with_suffix(caminho.suffix + ".tmp")
    temporario.write_text(conteudo, encoding="utf-8")
    temporario.replace(caminho)


def coletar(
    data_dir: Path,
    leis: list[dict] | None = None,
    buscar=buscar_html,
) -> dict:
    """Roda a coleta e grava o pacote. Retorna o resumo da rodada.

    Se qualquer lei cair em quarentena, o pacote anterior fica intacto
    (nada de manifest/leis/dados.js é sobrescrito) e o resumo traz
    ``quarentena`` com os motivos. ``buscar`` é injetável para testes
    sem rede.
    """
    leis = leis if leis is not None else LEIS
    data_dir = Path(data_dir)
    anterior = _ler_manifest(data_dir)
    anteriores = {l["id"]: l for l in (anterior or {}).get("leis", [])}
    hoje = agora().date().isoformat()

    coletadas: list[dict] = []
    quarentena: list[dict] = []

    for lei in leis:
        try:
            html_texto = buscar(lei["fonte_url"])
        except ErroColeta as exc:
            motivo = f"erro ao buscar na fonte oficial: {exc}"
            caminho = gravar_quarentena(
                data_dir, lei, motivo, {"artigos_encontrados": 0}
            )
            quarentena.append(
                {"id": lei["id"], "motivo": motivo, "arquivo": str(caminho)}
            )
            continue

        artigos = parse_artigos(html_texto)
        motivo = validar(lei, artigos, anteriores.get(lei["id"]))
        if motivo:
            caminho = gravar_quarentena(
                data_dir,
                lei,
                motivo,
                {
                    "artigos_encontrados": len(artigos),
                    "minimo_esperado": lei.get("minimo_esperado"),
                    "artigos_pacote_anterior": (
                        anteriores.get(lei["id"], {}).get("artigos")
                    ),
                    "primeiros_rotulos": [a["rotulo"] for a in artigos[:5]],
                },
            )
            quarentena.append(
                {"id": lei["id"], "motivo": motivo, "arquivo": str(caminho)}
            )
            continue

        coletadas.append(
            {
                "id": lei["id"],
                "titulo": lei["titulo"],
                "apelido": lei["apelido"],
                "fonte_url": lei["fonte_url"],
                "conferido_em": hoje,
                "artigos": artigos,
                "hash": hash_conjunto(artigos),
            }
        )

    if quarentena:
        # Pacote bom anterior intacto; sem pacote anterior, nada parcial.
        return {
            "ok": False,
            "versao": (anterior or {}).get("versao"),
            "leis": [
                {"id": c["id"], "artigos": len(c["artigos"])} for c in coletadas
            ],
            "quarentena": quarentena,
        }

    mudou = anterior is None or any(
        anteriores.get(c["id"], {}).get("hash") != c["hash"] for c in coletadas
    ) or len(anteriores) != len(coletadas)
    versao, gerado_em = _versao(anterior, mudou)

    manifest = {
        "versao": versao,
        "gerado_em": gerado_em,
        "fonte": FONTE_NOME,
        "leis": [
            {
                "id": c["id"],
                "titulo": c["titulo"],
                "apelido": c["apelido"],
                "fonte_url": c["fonte_url"],
                "conferido_em": c["conferido_em"],
                "artigos": len(c["artigos"]),
                "hash": c["hash"],
                "arquivo": f"leis/{c['id']}.json",
            }
            for c in coletadas
        ],
    }

    conteudos: dict[str, dict] = {}
    for c in coletadas:
        conteudo = {
            "id": c["id"],
            "titulo": c["titulo"],
            "apelido": c["apelido"],
            "fonte_url": c["fonte_url"],
            "conferido_em": c["conferido_em"],
            "artigos": c["artigos"],
        }
        conteudos[c["id"]] = conteudo
        _gravar_atomico(
            data_dir / "leis" / f"{c['id']}.json",
            json.dumps(conteudo, ensure_ascii=False, indent=2) + "\n",
        )

    _gravar_atomico(
        data_dir / "manifest.json",
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
    )

    # dados.js: o app abre via file:// sem fetch (offline).
    pacote_js = {"manifest": manifest, "leis": conteudos}
    js = json.dumps(pacote_js, ensure_ascii=False).replace("</", "<\\/")
    _gravar_atomico(data_dir / "dados.js", f"window.LEXIA_DATA = {js};\n")

    return {
        "ok": True,
        "versao": versao,
        "mudou": mudou,
        "leis": [
            {"id": c["id"], "artigos": len(c["artigos"]), "hash": c["hash"]}
            for c in coletadas
        ],
        "quarentena": [],
    }


# ------------------------------------------------------------------ CLI ---


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Coleta leis do Planalto e gera o pacote versionado da Lexia."
    )
    parser.add_argument(
        "--data-dir",
        type=Path,
        default=Path(__file__).resolve().parent.parent / "data",
        help="pasta do pacote (padrão: ../data)",
    )
    parser.add_argument(
        "--only", metavar="ID", help="coletar só a lei com este id"
    )
    args = parser.parse_args(argv)

    leis = LEIS
    if args.only:
        leis = [l for l in LEIS if l["id"] == args.only]
        if not leis:
            print(f"lei desconhecida: {args.only}", file=sys.stderr)
            print("ids:", ", ".join(l["id"] for l in LEIS), file=sys.stderr)
            return 2

    resumo = coletar(args.data_dir, leis=leis)

    for item in resumo["leis"]:
        print(f"{item['id']}: {item['artigos']} artigos")
    if resumo["quarentena"]:
        for item in resumo["quarentena"]:
            print(f"QUARENTENA {item['id']}: {item['motivo']}")
            print(f"  registro: {item['arquivo']}")
        versao = resumo["versao"] or "(nenhum pacote anterior)"
        print(f"Pacote anterior mantido intacto. Versão vigente: {versao}")
        return 1

    total = sum(item["artigos"] for item in resumo["leis"])
    estado = "atualizado" if resumo["mudou"] else "sem mudança"
    print(
        f"Pacote {estado}: {len(resumo['leis'])} leis, {total} artigos, "
        f"versão {resumo['versao']} (fonte: {FONTE_NOME})"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
