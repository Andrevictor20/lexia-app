#!/usr/bin/env python3
"""Pipeline de leis da Lexia (Sprint 0).

Busca o texto compilado de leis na fonte oficial (Planalto), quebra por
artigo, calcula hash SHA-256 por artigo e gera um pacote versionado em
``data/`` (manifest.json + leis/<id>.json + dados.js para abrir offline
via file://, sem fetch).

Regras de confiança:
- Só fonte oficial (planalto.gov.br). Nunca inventa texto de lei.
- Texto riscado no HTML oficial (<strike>/<s>/line-through) é redação
  revogada: fica fora.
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

# Cadastro das leis do pacote (0.2.0: legislação principal completa).
# minimo_esperado ≈ 85% da contagem da coleta real de 2027-01-01: abaixo
# disso o parse é suspeito e a lei vai para a quarentena.
# Categorias (contrato com o app): Constitucional, Consumidor, Trabalho,
# Civil, Penal, Processo, Tributário, Infância, Administrativo,
# Empresarial, Social. Maria da Penha fica em Social (proteção à mulher),
# não em Penal.
LEIS = [
    {
        "id": "constituicao-federal",
        "titulo": "Constituição da República Federativa do Brasil de 1988",
        "apelido": "Constituição Federal",
        "sigla": "CF",
        "categoria": "Constitucional",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
        # Corpo principal (250 arts. + letras) + ADCT (numeração reinicia).
        "minimo_esperado": 355,
    },
    {
        "id": "cdc",
        "titulo": "Lei nº 8.078, de 11 de setembro de 1990",
        "apelido": "Código de Defesa do Consumidor",
        "sigla": "CDC",
        "categoria": "Consumidor",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm",
        "minimo_esperado": 110,
    },
    {
        "id": "clt",
        "titulo": "Decreto-Lei nº 5.452, de 1º de maio de 1943",
        "apelido": "Consolidação das Leis do Trabalho",
        "sigla": "CLT",
        "categoria": "Trabalho",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm",
        "minimo_esperado": 870,
    },
    {
        "id": "codigo-civil",
        "titulo": "Lei nº 10.406, de 10 de janeiro de 2002",
        "apelido": "Código Civil",
        "sigla": "CC",
        "categoria": "Civil",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm",
        "minimo_esperado": 1770,
    },
    {
        "id": "lindb",
        "titulo": "Decreto-Lei nº 4.657, de 4 de setembro de 1942",
        "apelido": "Lei de Introdução às Normas do Direito Brasileiro",
        "sigla": "LINDB",
        "categoria": "Civil",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del4657compilado.htm",
        "minimo_esperado": 25,
    },
    {
        "id": "codigo-penal",
        "titulo": "Decreto-Lei nº 2.848, de 7 de dezembro de 1940",
        "apelido": "Código Penal",
        "sigla": "CP",
        "categoria": "Penal",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm",
        "minimo_esperado": 355,
    },
    {
        "id": "execucao-penal",
        "titulo": "Lei nº 7.210, de 11 de julho de 1984",
        "apelido": "Lei de Execução Penal",
        "sigla": "LEP",
        "categoria": "Penal",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l7210compilado.htm",
        "minimo_esperado": 185,
    },
    {
        "id": "drogas",
        "titulo": "Lei nº 11.343, de 23 de agosto de 2006",
        "apelido": "Lei de Drogas",
        "sigla": "LD",
        "categoria": "Penal",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11343.htm",
        "minimo_esperado": 85,
    },
    {
        "id": "cpc",
        "titulo": "Lei nº 13.105, de 16 de março de 2015",
        "apelido": "Código de Processo Civil",
        "sigla": "CPC",
        "categoria": "Processo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm",
        "minimo_esperado": 905,
    },
    {
        "id": "cpp",
        "titulo": "Decreto-Lei nº 3.689, de 3 de outubro de 1941",
        "apelido": "Código de Processo Penal",
        "sigla": "CPP",
        "categoria": "Processo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm",
        "minimo_esperado": 715,
    },
    {
        "id": "juizados",
        "titulo": "Lei nº 9.099, de 26 de setembro de 1995",
        "apelido": "Lei dos Juizados Especiais",
        "sigla": "JEC",
        "categoria": "Processo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l9099.htm",
        "minimo_esperado": 84,
    },
    {
        "id": "ctn",
        "titulo": "Lei nº 5.172, de 25 de outubro de 1966",
        "apelido": "Código Tributário Nacional",
        "sigla": "CTN",
        "categoria": "Tributário",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm",
        "minimo_esperado": 194,
    },
    {
        "id": "eca",
        "titulo": "Lei nº 8.069, de 13 de julho de 1990",
        "apelido": "Estatuto da Criança e do Adolescente",
        "sigla": "ECA",
        "categoria": "Infância",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm",
        "minimo_esperado": 278,
    },
    {
        "id": "ctb",
        "titulo": "Lei nº 9.503, de 23 de setembro de 1997",
        "apelido": "Código de Trânsito Brasileiro",
        "sigla": "CTB",
        "categoria": "Administrativo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm",
        "minimo_esperado": 333,
    },
    {
        "id": "licitacoes",
        "titulo": "Lei nº 14.133, de 1º de abril de 2021",
        "apelido": "Lei de Licitações e Contratos Administrativos",
        "sigla": "LIC",
        "categoria": "Administrativo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm",
        "minimo_esperado": 176,
    },
    {
        "id": "processo-adm",
        "titulo": "Lei nº 9.784, de 29 de janeiro de 1999",
        "apelido": "Lei do Processo Administrativo Federal",
        "sigla": "LPA",
        "categoria": "Administrativo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm",
        "minimo_esperado": 68,
    },
    {
        "id": "improbidade",
        "titulo": "Lei nº 8.429, de 2 de junho de 1992",
        "apelido": "Lei de Improbidade Administrativa",
        "sigla": "LIA",
        "categoria": "Administrativo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8429.htm",
        "minimo_esperado": 26,
    },
    {
        "id": "falencias",
        "titulo": "Lei nº 11.101, de 9 de fevereiro de 2005",
        "apelido": "Lei de Recuperação Judicial e Falências",
        "sigla": "LRF",
        "categoria": "Empresarial",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11101.htm",
        "minimo_esperado": 220,
    },
    {
        "id": "sociedades-anonimas",
        "titulo": "Lei nº 6.404, de 15 de dezembro de 1976",
        "apelido": "Lei das Sociedades por Ações",
        "sigla": "LSA",
        "categoria": "Empresarial",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l6404consol.htm",
        "minimo_esperado": 260,
    },
    {
        "id": "propriedade-industrial",
        "titulo": "Lei nº 9.279, de 14 de maio de 1996",
        "apelido": "Lei da Propriedade Industrial",
        "sigla": "LPI",
        "categoria": "Empresarial",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l9279.htm",
        "minimo_esperado": 209,
    },
    {
        "id": "direitos-autorais",
        "titulo": "Lei nº 9.610, de 19 de fevereiro de 1998",
        "apelido": "Lei de Direitos Autorais",
        "sigla": "LDA",
        "categoria": "Empresarial",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l9610.htm",
        "minimo_esperado": 103,
    },
    {
        "id": "maria-da-penha",
        "titulo": "Lei nº 11.340, de 7 de agosto de 2006",
        "apelido": "Lei Maria da Penha",
        "sigla": "LMP",
        "categoria": "Social",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm",
        "minimo_esperado": 48,
    },
    {
        "id": "estatuto-idoso",
        "titulo": "Lei nº 10.741, de 1º de outubro de 2003",
        "apelido": "Estatuto da Pessoa Idosa",
        "sigla": "EI",
        "categoria": "Social",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.741compilado.htm",
        "minimo_esperado": 101,
    },
    {
        "id": "inclusao",
        "titulo": "Lei nº 13.146, de 6 de julho de 2015",
        "apelido": "Lei Brasileira de Inclusão da Pessoa com Deficiência",
        "sigla": "LBI",
        "categoria": "Social",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm",
        "minimo_esperado": 112,
    },
    {
        "id": "ldb",
        "titulo": "Lei nº 9.394, de 20 de dezembro de 1996",
        "apelido": "Lei de Diretrizes e Bases da Educação Nacional",
        "sigla": "LDB",
        "categoria": "Social",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l9394.htm",
        "minimo_esperado": 102,
    },
    {
        "id": "sus",
        "titulo": "Lei nº 8.080, de 19 de setembro de 1990",
        "apelido": "Lei Orgânica da Saúde (SUS)",
        "sigla": "SUS",
        "categoria": "Social",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm",
        "minimo_esperado": 76,
    },
    {
        "id": "previdencia",
        "titulo": "Lei nº 8.213, de 24 de julho de 1991",
        "apelido": "Lei de Benefícios da Previdência Social",
        "sigla": "LBPS",
        "categoria": "Social",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm",
        "minimo_esperado": 137,
    },
    # Expansão 2027-01-02 (lote 3): EAOAB, LGPD, Inquilinato e Código
    # Eleitoral, nas categorias existentes do app (sem categoria nova):
    # EAOAB em Processo (postulação/ética da advocacia), LGPD e
    # Inquilinato em Civil, Eleitoral em Constitucional (direitos
    # políticos). minimo_esperado ≈ 85% da coleta real de 2027-01-02
    # (96, 79, 91 e 389 artigos).
    {
        "id": "estatuto-advocacia",
        "titulo": "Lei nº 8.906, de 4 de julho de 1994",
        "apelido": "Estatuto da Advocacia e da OAB",
        "sigla": "EAOAB",
        "categoria": "Processo",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8906.htm",
        "minimo_esperado": 81,
    },
    {
        "id": "lgpd",
        "titulo": "Lei nº 13.709, de 14 de agosto de 2018",
        "apelido": "Lei Geral de Proteção de Dados Pessoais",
        "sigla": "LGPD",
        "categoria": "Civil",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
        "minimo_esperado": 67,
    },
    {
        "id": "inquilinato",
        "titulo": "Lei nº 8.245, de 18 de outubro de 1991",
        "apelido": "Lei do Inquilinato",
        "sigla": "LI",
        "categoria": "Civil",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l8245.htm",
        "minimo_esperado": 77,
    },
    {
        "id": "codigo-eleitoral",
        "titulo": "Lei nº 4.737, de 15 de julho de 1965",
        "apelido": "Código Eleitoral",
        "sigla": "CE",
        "categoria": "Constitucional",
        "fonte_url": "https://www.planalto.gov.br/ccivil_03/leis/l4737compilado.htm",
        "minimo_esperado": 330,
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
    # Algumas páginas do Planalto vêm em UTF-16 com BOM (ex.: Lei Maria
    # da Penha, verificado em 2027-01-01) e sem charset no cabeçalho;
    # decodificar como windows-1252 gera lixo com NULs e parse vazio.
    if bruto.startswith((b"\xff\xfe", b"\xfe\xff")):
        # A página da LMP tem um byte ímpar no fim: replace, não quebra.
        return bruto.decode("utf-16", errors="replace")
    if bruto.startswith(b"\xef\xbb\xbf"):
        return bruto.decode("utf-8-sig")
    # As demais vêm em windows-1252 e sem charset no cabeçalho.
    for codificacao in [charset, "utf-8", "windows-1252"]:
        if not codificacao:
            continue
        try:
            return bruto.decode(codificacao)
        except (UnicodeDecodeError, LookupError):
            continue
    return bruto.decode("windows-1252", errors="replace")


# ---------------------------------------------------------------- parse ---


_TAGS_RISCADO = ("strike", "s", "del")
# Tags vazias: nunca têm fechamento, não entram na pilha.
_TAGS_VAZIAS = ("br", "img", "hr", "meta", "link", "input", "col")


class _ExtratorParagrafos(HTMLParser):
    """Extrai os <p> da página, ignorando script/style e texto riscado.

    No HTML compilado do Planalto, redação revogada vem riscada de três
    jeitos: <strike>/<s>/<del> ou style="text-decoration:line-through"
    num <span> (verificado em 2027-01-01 no CPC, LDB, Previdência etc.).
    Ela não entra no pacote (vale só o texto vigente); sem isso a redação
    antiga duplica o artigo ao lado da nova.
    """

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.paragrafos: list[str] = []
        self._atual: list[str] | None = None
        self._riscado = 0
        self._ignorar = 0
        # Pilha de (tag, riscado, ignorar) para fechar o que abriu.
        self._pilha: list[tuple[str, bool, bool]] = []

    def handle_starttag(self, tag, attrs):
        estilo = dict(attrs).get("style") or ""
        riscado = tag in _TAGS_RISCADO or "line-through" in estilo.replace(
            " ", ""
        )
        ignorar = tag in ("script", "style")
        if tag not in _TAGS_VAZIAS:
            self._pilha.append((tag, riscado, ignorar))
            self._riscado += riscado
            self._ignorar += ignorar
        if tag == "p":
            self._atual = []
        elif tag == "br" and self._atual is not None:
            self._atual.append(" ")

    def handle_endtag(self, tag):
        # Desempilha até a tag correspondente (HTML do Planalto nem sempre
        # fecha tudo na ordem); tags órfãs são ignoradas.
        for i in range(len(self._pilha) - 1, -1, -1):
            if self._pilha[i][0] == tag:
                for _, riscado, ignorar in self._pilha[i:]:
                    self._riscado -= riscado
                    self._ignorar -= ignorar
                del self._pilha[i:]
                break
        if tag == "p" and self._atual is not None:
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


# Formatos reais do Planalto (verificados em 2027-01-01):
# "Art. 1º ...", "Art. 10. ...", "Art. 103-A. ...", "Art. 60.Nos..."
# (sem espaço), "Art. 1.000." / "Art. 2.046." (milhar com ponto, CC/CPC),
# "Art. 3º-A." (letra depois do ordinal, CPP), "Art. 359-M-A." (duas
# letras, CP), "Art. 401A." (letra colada, CLT), "Art. 3o ..." (ordinal
# com a letra o colada, CPP) e "Art. 8º-B ." (espaço antes do ponto).
# Lote 3 (2027-01-02): "Art. 5 7." com dígitos espaçados (LGPD, art. 57
# vetado — sem isso virava um segundo Art. 5º) e prefixo com erro de
# digitação da fonte oficial, "At. 248." / "Ar. 337." (Código Eleitoral).
# A letra do artigo vem colada no hífen ("58-A."); hífen com espaços é
# separador do caput ("Art. 361 - Este Código...", CP) e não pode
# engolir a primeira letra do texto.
_RE_ARTIGO = re.compile(
    r"^(?:Art|At|Ar)\.?\s*(\d{1,3}(?:\.\d{3})+|\d(?:\s\d)+(?=\s*\.)|\d+)"
    r"(?:[º°]|o(?=[\s.\-]))?"
    r"(?:-([A-Z])(?![a-zà-ÿ])(?:-([A-Z])(?![a-zà-ÿ]))?|([A-Z])(?=\.))?"
    r"\s*\.?\s*(.*)$",
    re.DOTALL,
)
# Cabeçalho também leva letra: "CAPÍTULO II-A" (Lei de Drogas).
_RE_NUM_CABECALHO = r"([IVXLCDM]+(?:-[A-Z])?|\d+(?:-[A-Z])?)"
_RE_TITULO = re.compile(
    rf"^T[IÍ]TULO\s+{_RE_NUM_CABECALHO}\b\s*[-–—.]?\s*(.*)$", re.I
)
_RE_CAPITULO = re.compile(
    rf"^CAP[IÍ]TULO\s+{_RE_NUM_CABECALHO}\b\s*[-–—.]?\s*(.*)$", re.I
)
_RE_SECAO = re.compile(
    rf"^(SE[ÇC][ÃA]O|SUBSE[ÇC][ÃA]O)\s+{_RE_NUM_CABECALHO}\b\s*[-–—.]?\s*(.*)$",
    re.I,
)
_RE_ADCT = re.compile(
    r"^ATO DAS DISPOSI[ÇC][ÕO]ES CONSTITUCIONAIS TRANSIT[ÓO]RIAS\.?$", re.I
)
# Fim do texto normativo: assinatura/data e nota de rodapé do Planalto.
_RE_FECHO = re.compile(
    r"^(Bras[íi]lia,\s|Este texto n[ãa]o substitui)", re.I
)


def _numero_artigo(m: re.Match) -> str:
    """Número curto do artigo: sem ponto de milhar, letras com hífen.

    "1.000" -> "1000", "3º-A" -> "3-A", "359-M-A" -> "359-M-A",
    "401A" -> "401-A".
    """
    numero = m.group(1).replace(".", "").replace(" ", "")
    for letra in (m.group(2), m.group(3), m.group(4)):
        if letra:
            numero += f"-{letra}"
    return numero


def _rotulo(numero: str) -> str:
    base, _, letras = numero.partition("-")
    if base.isdigit() and int(base) <= 9 and not letras:
        return f"Art. {numero}º"
    if base.isdigit() and int(base) >= 1000:
        # Convenção brasileira: Art. 1.000, Art. 2.046.
        base = f"{int(base):,}".replace(",", ".")
        numero = base + (f"-{letras}" if letras else "")
    return f"Art. {numero}"


def _juntar_cabecalho(rotulo: str, resto: str) -> str:
    resto = resto.strip(" -–—.")
    return f"{rotulo} — {resto}" if resto else rotulo


def _sem_notas_iniciais(texto: str) -> str:
    """Remove notas entre parênteses do começo ("(Incluído pela Lei...)").

    No cabeçalho elas são registro da alteração, não o nome do
    título/capítulo/seção. Retorna "" se o texto era só nota.
    """
    texto = texto.strip(" -–—.")
    while texto.startswith("("):
        fecha = texto.find(")")
        if fecha == -1:
            break
        texto = texto[fecha + 1 :].strip(" -–—.")
    return texto


# Artigos revogados/vetados colados no mesmo <p> (Código Eleitoral,
# 2027-01-02): "Art. 246. (Revogado...) Art. 247. (Revogado...)" — sem
# separar, o segundo some dentro do texto do primeiro. Só separa nesse
# formato fechado (fecha parêntese + "Art. N. (Revogado/VETADO"), para
# citação no meio do texto ("nos termos do Art. 5º") nunca virar artigo.
_RE_ARTIGO_COLADO = re.compile(
    r"(?<=\))\s+(?=Art\.\s*\d+(?:-[A-Z])?\.\s*\((?:Revogado|VETADO)\b)"
)


def _separar_artigos_colados(paragrafos: list[str]) -> list[str]:
    separados: list[str] = []
    for paragrafo in paragrafos:
        separados.extend(_RE_ARTIGO_COLADO.split(paragrafo))
    return separados


def parse_artigos(html_texto: str) -> list[dict]:
    """Quebra o HTML oficial em artigos.

    Retorna [{numero, rotulo, capitulo, texto, hash}]. ``texto`` é o caput
    (sem o prefixo "Art. N") seguido dos parágrafos/incisos, separados por
    linha em branco. ``capitulo`` junta título/capítulo/seção vigentes
    (ou o ADCT, cuja numeração reinicia na Constituição); None se não há.
    """
    extrator = _ExtratorParagrafos()
    extrator.feed(html_texto)
    paragrafos = _separar_artigos_colados(extrator.paragrafos)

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
        # (ex.: "TÍTULO I" / "Dos Princípios Fundamentais"). Entre os dois
        # pode vir só a nota da alteração ("(Redação dada pela Lei nº
        # 13.840, de 2019)"): ela não é subtítulo, continua aguardando.
        if aguardando_subtitulo is not None:
            if _RE_ARTIGO.match(paragrafo) or _eh_cabecalho(paragrafo):
                aguardando_subtitulo = None
            else:
                subtitulo = _sem_notas_iniciais(paragrafo)
                if not subtitulo:
                    continue
                nivel, base = aguardando_subtitulo
                aguardando_subtitulo = None
                valor = _juntar_cabecalho(base, subtitulo)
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
            resto = _sem_notas_iniciais(m.group(2))
            if resto:
                titulo, capitulo, secao = _juntar_cabecalho(base, resto), None, None
            else:
                aguardando_subtitulo = ["titulo", base]
            continue

        m = _RE_CAPITULO.match(paragrafo)
        if m and _parece_cabecalho(paragrafo):
            fechar()
            ignorando_fecho = False
            base = f"CAPÍTULO {m.group(1).upper()}"
            resto = _sem_notas_iniciais(m.group(2))
            if resto:
                capitulo, secao = _juntar_cabecalho(base, resto), None
            else:
                aguardando_subtitulo = ["capitulo", base]
            continue

        m = _RE_SECAO.match(paragrafo)
        if m and _parece_cabecalho(paragrafo):
            fechar()
            ignorando_fecho = False
            nome = "SUBSEÇÃO" if m.group(1).lower().startswith("sub") else "SEÇÃO"
            base = f"{nome} {m.group(2).upper()}"
            resto = _sem_notas_iniciais(m.group(3))
            if resto:
                secao = _juntar_cabecalho(base, resto)
            else:
                aguardando_subtitulo = ["secao", base]
            continue

        m = _RE_ARTIGO.match(paragrafo)
        if m:
            fechar()
            ignorando_fecho = False
            numero = _numero_artigo(m)
            # "Art. 1º - Esta Consolidação..." (CLT): o hífen é separador.
            caput = re.sub(r"^[-–—]\s+", "", normalizar_espacos(m.group(5)))
            # "Art. 1 o Toda pessoa..." (CC): ordinal sobrescrito vira
            # "o" solto na extração. Só vale p/ 1º–9º e caput maiúsculo.
            if int(numero.split("-")[0]) <= 9 and re.match(
                r"^o\s+[A-ZÀ-Þ]", caput
            ):
                caput = caput[2:]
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


# ------------------------------------------------------------------ diff --

def _chaves_artigos(artigos: list[dict]) -> list[str]:
    """Identidade estável do artigo dentro da lei.

    Número sozinho repete (ADCT reinicia a numeração na CF), então a
    chave é capítulo + número + ocorrência entre iguais.
    """
    contagem: dict[str, int] = {}
    chaves = []
    for a in artigos:
        base = f"{a.get('capitulo', '')}|{a.get('numero', '')}"
        contagem[base] = contagem.get(base, 0) + 1
        chaves.append(f"{base}|{contagem[base]}")
    return chaves


def _resumo_artigo(artigo: dict | None) -> dict | None:
    if artigo is None:
        return None
    return {
        "numero": artigo.get("numero"),
        "rotulo": artigo.get("rotulo"),
        "capitulo": artigo.get("capitulo"),
        "texto": artigo.get("texto"),
        "hash": artigo.get("hash"),
    }


def diff_lei(antes: dict | None, depois: dict | None) -> dict:
    """Artigos alterados/incluídos/removidos de uma lei, com antes/depois."""
    arts_antes = (antes or {}).get("artigos", [])
    arts_depois = (depois or {}).get("artigos", [])
    mapa_antes = dict(zip(_chaves_artigos(arts_antes), arts_antes))
    mapa_depois = dict(zip(_chaves_artigos(arts_depois), arts_depois))
    alterados, incluidos, removidos = [], [], []
    for chave, novo in mapa_depois.items():
        velho = mapa_antes.get(chave)
        if velho is None:
            incluidos.append({"chave": chave, "antes": None, "depois": _resumo_artigo(novo)})
        elif velho.get("hash") != novo.get("hash"):
            alterados.append(
                {"chave": chave, "antes": _resumo_artigo(velho), "depois": _resumo_artigo(novo)}
            )
    for chave, velho in mapa_antes.items():
        if chave not in mapa_depois:
            removidos.append({"chave": chave, "antes": _resumo_artigo(velho), "depois": None})
    return {"alterados": alterados, "incluidos": incluidos, "removidos": removidos}


def diff_pacotes(
    leis_antes: dict[str, dict],
    leis_depois: dict[str, dict],
    versao_antes: str | None = None,
    versao_depois: str | None = None,
) -> dict:
    """Diff completo entre dois pacotes (dict id -> conteúdo da lei)."""
    por_lei = {}
    totais = {"alterados": 0, "incluidos": 0, "removidos": 0}
    for lei_id in sorted(set(leis_antes) | set(leis_depois)):
        d = diff_lei(leis_antes.get(lei_id), leis_depois.get(lei_id))
        if d["alterados"] or d["incluidos"] or d["removidos"]:
            meta = leis_depois.get(lei_id) or leis_antes.get(lei_id) or {}
            por_lei[lei_id] = {
                "apelido": meta.get("apelido"),
                "sigla": meta.get("sigla"),
                **d,
            }
            for tipo in totais:
                totais[tipo] += len(d[tipo])
    return {
        "versao_antes": versao_antes,
        "versao_depois": versao_depois,
        "totais": totais,
        "leis": por_lei,
    }


def ler_pacote_dir(data_dir: Path) -> tuple[dict | None, dict[str, dict]]:
    """Lê manifest + leis de uma pasta de pacote (data/ ou publicado)."""
    data_dir = Path(data_dir)
    manifest = _ler_manifest(data_dir)
    if not manifest:
        return None, {}
    leis: dict[str, dict] = {}
    for item in manifest.get("leis", []):
        caminho = data_dir / item.get("arquivo", f"leis/{item['id']}.json")
        try:
            leis[item["id"]] = json.loads(caminho.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            continue
    return manifest, leis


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
                "sigla": lei.get("sigla"),
                "categoria": lei.get("categoria"),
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
        "schema": 1,
        "versao": versao,
        "gerado_em": gerado_em,
        "fonte": FONTE_NOME,
        "total_artigos": sum(len(c["artigos"]) for c in coletadas),
        "leis": [
            {
                "id": c["id"],
                "titulo": c["titulo"],
                "apelido": c["apelido"],
                "sigla": c["sigla"],
                "categoria": c["categoria"],
                "fonte_url": c["fonte_url"],
                "conferido_em": c["conferido_em"],
                "artigos": len(c["artigos"]),
                "hash": c["hash"],
                "arquivo": f"leis/{c['id']}.json",
            }
            for c in coletadas
        ],
    }

    # Conteúdo anterior lido ANTES de sobrescrever: é a base do diff
    # antes/depois que o app mostra no Diário da lei.
    _, conteudos_antes = ler_pacote_dir(data_dir)

    conteudos: dict[str, dict] = {}
    for c in coletadas:
        conteudo = {
            "id": c["id"],
            "titulo": c["titulo"],
            "apelido": c["apelido"],
            "sigla": c["sigla"],
            "categoria": c["categoria"],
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

    # diff.json: o que mudou vs. pacote anterior, artigo a artigo.
    diff = diff_pacotes(
        conteudos_antes,
        conteudos,
        versao_antes=(anterior or {}).get("versao"),
        versao_depois=versao,
    )
    _gravar_atomico(
        data_dir / "diff.json",
        json.dumps(diff, ensure_ascii=False, indent=2) + "\n",
    )

    # dados.js: o app abre via file:// sem fetch (offline).
    pacote_js = {"manifest": manifest, "leis": conteudos}
    js = json.dumps(pacote_js, ensure_ascii=False).replace("</", "<\\/")
    _gravar_atomico(data_dir / "dados.js", f"window.LEXIA_DATA = {js};\n")

    return {
        "ok": True,
        "versao": versao,
        "mudou": mudou,
        "diff": diff["totais"],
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
