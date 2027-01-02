"""Testes do pipeline de leis da Lexia. Sem rede: HTML de exemplo embutido.

Rodar:  python3 -m unittest discover -s tests -v
        (a partir de ~/workspace/lexia/app-mvp)
"""

import hashlib
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "pipeline"))

import coletar  # noqa: E402
import publicar  # noqa: E402

# Fixture mínima no formato do HTML do Planalto (texto fictício, só p/ teste).
HTML_EXEMPLO = """
<html><head><title>Lei de exemplo</title><style>p{}</style></head>
<body>
<p>Presidência da República</p>
<p>LEI Nº 0.000, DE 1 DE JANEIRO DE 2000.</p>
<p>TÍTULO I</p>
<p>Das Disposições Gerais</p>
<p>CAPÍTULO I Dos Princípios</p>
<p>Art. 1º Esta lei de <b>exemplo</b> serve só para teste.</p>
<p>Parágrafo único. Texto do parágrafo   com espaços
   irregulares.</p>
<p>Art. 2º Segundo artigo, com inciso:</p>
<p>I - primeiro inciso;</p>
<p><strike>Art. 2º Redação antiga revogada, não pode entrar.</strike></p>
<p>Art. 10. Artigo de dois dígitos não leva ordinal.</p>
<p>Art. 10-A. Artigo com letra.</p>
<p>Brasília, 1 de janeiro de 2000.</p>
<p>ASSINATURA QUE NÃO É ARTIGO</p>
<p>Este texto não substitui o publicado no DOU.</p>
</body></html>
"""

HTML_QUEBRADO = "<html><body><p>Página de erro, sem lei nenhuma.</p></body></html>"

LEI_TESTE = {
    "id": "lei-exemplo",
    "titulo": "Lei de exemplo (fixture de teste)",
    "apelido": "Exemplo",
    "sigla": "EX",
    "categoria": "Civil",
    "fonte_url": "https://www.planalto.gov.br/exemplo.htm",
    "minimo_esperado": 3,
}

# Formatos reais do Planalto que quebraram o parse (2027-01-01, pacote
# completo): milhar com ponto, letra depois do ordinal, duas letras,
# letra colada, ordinal com "o", ordinal solto, hífen separador de
# caput, redação antiga riscada via CSS/<s> e cabeçalho com letra e
# nota de alteração antes do subtítulo. Texto fictício, só p/ teste.
HTML_FORMATOS = """
<html><body>
<p>CAPÍTULO II-A</p>
<p>(Incluído pela Lei nº 0, de 2000)</p>
<p>Das Coisas de Exemplo</p>
<p>Art. 1 o Primeiro artigo, ordinal solto.</p>
<p>Art. 3o Terceiro artigo, ordinal com a letra o.</p>
<p>Art. 3º-A. Artigo com letra depois do ordinal.</p>
<p>Art. 58 - A duração de exemplo não é artigo 58-A.</p>
<p>Art. 58-A. Este sim é o artigo com letra.</p>
<p>Art. 359-M-A. Artigo com duas letras.</p>
<p>Art. 401A. Artigo com letra colada.</p>
<p>Art. 1.000. Artigo com milhar.</p>
<p>Art. 2.046. Último artigo com milhar.</p>
<p><span style="text-decoration:line-through">Art. 2.046. Redação antiga riscada via CSS.</span></p>
<p><s>Art. 2.047. Redação antiga riscada com a tag s.</s></p>
<p>Brasília, 1 de janeiro de 2000.</p>
</body></html>
"""


# Formatos reais do lote 3 (2027-01-02: EAOAB, LGPD, Inquilinato,
# Código Eleitoral): dígitos espaçados ("Art. 5 7.", LGPD), prefixo com
# erro da fonte ("At. 248." / "Ar. 337.", Eleitoral) e revogados colados
# no mesmo parágrafo ("Art. 246. (Revogado...) Art. 247. (Revogado...)").
# Citação no meio do texto não pode virar artigo. Texto fictício.
HTML_LOTE3 = """
<html><body>
<p>Art. 5º Quinto artigo de exemplo.</p>
<p>Art. 5 7. (VETADO).</p>
<p>Art. 246. (Revogado pela Lei nº 0, de 2000) Art. 247. (Revogado pela Lei nº 0, de 2000)</p>
<p>At. 248. Artigo com prefixo digitado errado na fonte.</p>
<p>Ar. 337. Outro artigo com prefixo digitado errado.</p>
<p>Art. 338. Texto que cita o Art. 239. no meio e continua sendo um só.</p>
<p>Brasília, 1 de janeiro de 2000.</p>
</body></html>
"""


def buscar_exemplo(url):
    return HTML_EXEMPLO


class TestParse(unittest.TestCase):
    def setUp(self):
        self.artigos = coletar.parse_artigos(HTML_EXEMPLO)

    def test_extrai_artigos_na_ordem(self):
        self.assertEqual(
            [a["numero"] for a in self.artigos], ["1", "2", "10", "10-A"]
        )
        self.assertEqual(
            [a["rotulo"] for a in self.artigos],
            ["Art. 1º", "Art. 2º", "Art. 10", "Art. 10-A"],
        )

    def test_texto_limpo_sem_html_e_sem_prefixo(self):
        primeiro = self.artigos[0]
        self.assertTrue(primeiro["texto"].startswith("Esta lei de exemplo"))
        self.assertNotIn("<b>", primeiro["texto"])
        # Parágrafo seguinte entra no mesmo artigo, espaços normalizados.
        self.assertIn(
            "Parágrafo único. Texto do parágrafo com espaços irregulares.",
            primeiro["texto"],
        )

    def test_texto_riscado_revogado_fica_fora(self):
        textos = " ".join(a["texto"] for a in self.artigos)
        self.assertNotIn("Redação antiga revogada", textos)
        self.assertEqual([a["numero"] for a in self.artigos].count("2"), 1)

    def test_capitulo_capturado(self):
        self.assertEqual(
            self.artigos[0]["capitulo"],
            "TÍTULO I — Das Disposições Gerais · CAPÍTULO I — Dos Princípios",
        )

    def test_assinatura_nao_vira_texto_de_artigo(self):
        textos = " ".join(a["texto"] for a in self.artigos)
        self.assertNotIn("ASSINATURA", textos)
        self.assertNotIn("não substitui", textos)

    def test_html_sem_artigos_retorna_vazio(self):
        self.assertEqual(coletar.parse_artigos(HTML_QUEBRADO), [])


class TestFormatosPlanalto(unittest.TestCase):
    """Regressões do pacote completo de leis (2027-01-01)."""

    def setUp(self):
        self.artigos = coletar.parse_artigos(HTML_FORMATOS)
        self.por_numero = {a["numero"]: a for a in self.artigos}

    def test_numeros_e_rotulos_dos_formatos_novos(self):
        self.assertEqual(
            [a["numero"] for a in self.artigos],
            ["1", "3", "3-A", "58", "58-A", "359-M-A", "401-A", "1000", "2046"],
        )
        self.assertEqual(self.por_numero["1000"]["rotulo"], "Art. 1.000")
        self.assertEqual(self.por_numero["2046"]["rotulo"], "Art. 2.046")
        self.assertEqual(self.por_numero["3-A"]["rotulo"], "Art. 3-A")

    def test_caput_sem_letra_engolida_nem_ordinal_solto(self):
        self.assertTrue(
            self.por_numero["1"]["texto"].startswith("Primeiro artigo")
        )
        self.assertTrue(
            self.por_numero["3"]["texto"].startswith("Terceiro artigo")
        )
        # Hífen separador não vira letra do artigo nem come o caput.
        self.assertTrue(
            self.por_numero["58"]["texto"].startswith("A duração de exemplo")
        )

    def test_riscado_css_e_tag_s_fica_fora(self):
        textos = " ".join(a["texto"] for a in self.artigos)
        self.assertNotIn("Redação antiga riscada", textos)
        self.assertEqual(
            [a["numero"] for a in self.artigos].count("2046"), 1
        )

    def test_cabecalho_com_letra_e_nota_antes_do_subtitulo(self):
        self.assertEqual(
            self.artigos[0]["capitulo"],
            "CAPÍTULO II-A — Das Coisas de Exemplo",
        )

    def test_pagina_utf16_com_bom_decodifica(self):
        # Lei Maria da Penha vem em UTF-16 com BOM (e byte ímpar no fim).
        bruto = HTML_EXEMPLO.encode("utf-16") + b" "
        texto = coletar._decodificar(bruto, None)
        self.assertEqual(len(coletar.parse_artigos(texto)), 4)


class TestFormatosLote3(unittest.TestCase):
    """Regressões do lote 3 (2027-01-02): LGPD e Código Eleitoral."""

    def setUp(self):
        self.artigos = coletar.parse_artigos(HTML_LOTE3)

    def test_digitos_espacados_prefixo_errado_e_revogados_colados(self):
        self.assertEqual(
            [a["numero"] for a in self.artigos],
            ["5", "57", "246", "247", "248", "337", "338"],
        )
        por_numero = {a["numero"]: a for a in self.artigos}
        self.assertEqual(por_numero["57"]["texto"], "(VETADO).")
        self.assertTrue(por_numero["247"]["texto"].startswith("(Revogado"))
        self.assertTrue(
            por_numero["248"]["texto"].startswith("Artigo com prefixo")
        )

    def test_citacao_no_meio_do_texto_nao_vira_artigo(self):
        textos = " ".join(a["texto"] for a in self.artigos)
        self.assertIn("cita o Art. 239. no meio", textos)


class TestCadastroDeLeis(unittest.TestCase):
    CATEGORIAS = {
        "Constitucional", "Consumidor", "Trabalho", "Civil", "Penal",
        "Processo", "Tributário", "Infância", "Administrativo",
        "Empresarial", "Social",
    }

    def test_cadastro_cobre_as_areas_prometidas(self):
        # Briefing 0.2.0: 8 áreas com lei real (o cadastro cobre as 11
        # categorias do contrato com o app).
        categorias = {lei["categoria"] for lei in coletar.LEIS}
        self.assertEqual(categorias, self.CATEGORIAS)
        self.assertGreaterEqual(len(categorias), 8)

    def test_toda_lei_tem_sigla_categoria_e_fonte_oficial(self):
        ids = [lei["id"] for lei in coletar.LEIS]
        self.assertEqual(len(ids), len(set(ids)), "ids duplicados")
        for lei in coletar.LEIS:
            self.assertTrue(lei["sigla"], lei["id"])
            self.assertIn(lei["categoria"], self.CATEGORIAS, lei["id"])
            self.assertTrue(
                lei["fonte_url"].startswith(
                    "https://www.planalto.gov.br/ccivil_03/"
                ),
                lei["id"],
            )
            self.assertGreater(lei["minimo_esperado"], 0, lei["id"])


class TestHash(unittest.TestCase):
    def test_hash_estavel_e_sha256_do_texto_normalizado(self):
        artigos = coletar.parse_artigos(HTML_EXEMPLO)
        de_novo = coletar.parse_artigos(HTML_EXEMPLO)
        self.assertEqual(
            [a["hash"] for a in artigos], [a["hash"] for a in de_novo]
        )
        esperado = hashlib.sha256(
            "Esta lei de exemplo serve só para teste.\n"
            "Parágrafo único. Texto do parágrafo com espaços irregulares.".encode(
                "utf-8"
            )
        ).hexdigest()
        self.assertEqual(artigos[0]["hash"], esperado)

    def test_hash_muda_se_texto_muda(self):
        self.assertNotEqual(
            coletar.hash_texto("texto um"), coletar.hash_texto("texto dois")
        )


class TestPacoteEQuarentena(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.data = Path(self.tmp.name) / "data"

    def tearDown(self):
        self.tmp.cleanup()

    def _coletar_bom(self):
        resumo = coletar.coletar(
            self.data, leis=[LEI_TESTE], buscar=buscar_exemplo
        )
        self.assertTrue(resumo["ok"], resumo)
        return resumo

    def test_manifest_consistente_com_arquivos(self):
        resumo = self._coletar_bom()
        manifest = json.loads((self.data / "manifest.json").read_text("utf-8"))
        self.assertEqual(manifest["versao"], resumo["versao"])
        self.assertEqual(manifest["fonte"], "Planalto (planalto.gov.br)")
        self.assertEqual(len(manifest["leis"]), 1)

        entrada = manifest["leis"][0]
        # Contrato com o app: sigla e categoria no manifest e na lei.
        self.assertEqual(entrada["sigla"], "EX")
        self.assertEqual(entrada["categoria"], "Civil")
        conteudo = json.loads(
            (self.data / entrada["arquivo"]).read_text("utf-8")
        )
        self.assertEqual(conteudo["sigla"], "EX")
        self.assertEqual(conteudo["categoria"], "Civil")
        self.assertEqual(entrada["artigos"], len(conteudo["artigos"]))
        self.assertEqual(entrada["artigos"], 4)
        self.assertEqual(
            entrada["hash"], coletar.hash_conjunto(conteudo["artigos"])
        )
        for artigo in conteudo["artigos"]:
            self.assertEqual(
                artigo["hash"], coletar.hash_texto(artigo["texto"])
            )

        dados_js = (self.data / "dados.js").read_text("utf-8")
        self.assertTrue(dados_js.startswith("window.LEXIA_DATA = "))
        pacote = json.loads(dados_js[len("window.LEXIA_DATA = ") : -2])
        self.assertEqual(pacote["manifest"], manifest)
        self.assertEqual(pacote["leis"]["lei-exemplo"], conteudo)

    def test_idempotente_sem_mudanca_mantem_versao(self):
        primeiro = self._coletar_bom()
        segundo = self._coletar_bom()
        self.assertFalse(segundo["mudou"])
        self.assertEqual(primeiro["versao"], segundo["versao"])

    def test_quarentena_nao_derruba_pacote_bom(self):
        self._coletar_bom()
        antes = {
            nome: (self.data / nome).read_bytes()
            for nome in ("manifest.json", "dados.js", "leis/lei-exemplo.json")
        }

        resumo = coletar.coletar(
            self.data,
            leis=[LEI_TESTE],
            buscar=lambda url: HTML_QUEBRADO,
        )

        self.assertFalse(resumo["ok"])
        self.assertEqual(len(resumo["quarentena"]), 1)
        self.assertIn("nenhum artigo", resumo["quarentena"][0]["motivo"])
        # Pacote bom intacto, byte a byte.
        for nome, conteudo in antes.items():
            self.assertEqual((self.data / nome).read_bytes(), conteudo, nome)
        # Registro da quarentena gravado com o motivo.
        registros = list((self.data / "quarentena").glob("*-lei-exemplo.json"))
        self.assertEqual(len(registros), 1)
        registro = json.loads(registros[0].read_text("utf-8"))
        self.assertIn("motivo", registro)
        self.assertEqual(registro["artigos_encontrados"], 0)

    def test_quarentena_por_queda_brusca_e_minimo(self):
        lei = dict(LEI_TESTE, minimo_esperado=1)
        artigos = coletar.parse_artigos(HTML_EXEMPLO)  # 4 artigos
        # Anterior tinha 10, agora 4: queda de 60% > limite de 20%.
        motivo = coletar.validar(lei, artigos, {"artigos": 10})
        self.assertIn("queda brusca", motivo)
        # Abaixo do mínimo esperado da lei.
        motivo = coletar.validar(
            dict(LEI_TESTE, minimo_esperado=99), artigos, None
        )
        self.assertIn("mínimo esperado", motivo)
        # Parse são passa.
        self.assertIsNone(coletar.validar(lei, artigos, {"artigos": 4}))

    def test_erro_de_rede_vai_para_quarentena(self):
        self._coletar_bom()
        manifest_antes = (self.data / "manifest.json").read_bytes()

        def buscar_falhando(url):
            raise coletar.ErroColeta("URLError: conexão recusada (fixture)")

        resumo = coletar.coletar(
            self.data, leis=[LEI_TESTE], buscar=buscar_falhando
        )
        self.assertFalse(resumo["ok"])
        self.assertIn("erro ao buscar", resumo["quarentena"][0]["motivo"])
        self.assertEqual(
            (self.data / "manifest.json").read_bytes(), manifest_antes
        )


def _lei_fixture(textos):
    artigos = [
        {
            "numero": str(i + 1),
            "rotulo": f"Art. {i + 1}º",
            "capitulo": "Cap. I",
            "texto": t,
            "hash": coletar.hash_texto(t),
        }
        for i, t in enumerate(textos)
    ]
    return {"id": "exemplo", "apelido": "Exemplo", "sigla": "EX", "artigos": artigos}


class TestDiffEPublicar(unittest.TestCase):
    def test_diff_alterado_incluido_removido_com_antes_depois(self):
        antes = {"exemplo": _lei_fixture(["um", "dois", "três"])}
        depois = {"exemplo": _lei_fixture(["um", "dois alterado", "quatro"])}
        # terceiro artigo: mesmo número/capítulo, texto novo = alterado;
        # para incluído/removido de verdade, muda a contagem:
        depois["exemplo"]["artigos"].append(
            {"numero": "4", "rotulo": "Art. 4º", "capitulo": "Cap. I",
             "texto": "novo", "hash": coletar.hash_texto("novo")}
        )
        d = coletar.diff_pacotes(antes, depois, "v1", "v2")
        self.assertEqual(d["totais"], {"alterados": 2, "incluidos": 1, "removidos": 0})
        alt = d["leis"]["exemplo"]["alterados"][0]
        self.assertEqual(alt["antes"]["texto"], "dois")
        self.assertEqual(alt["depois"]["texto"], "dois alterado")
        self.assertEqual(d["leis"]["exemplo"]["incluidos"][0]["depois"]["texto"], "novo")
        # Remoção: pacote novo sem o último artigo.
        menor = {"exemplo": _lei_fixture(["um", "dois alterado"])}
        d2 = coletar.diff_pacotes(depois, menor, "v2", "v3")
        self.assertEqual(d2["totais"]["removidos"], 2)
        self.assertIsNone(d2["leis"]["exemplo"]["removidos"][0]["depois"])

    def test_diff_numero_repetido_nao_confunde(self):
        # ADCT: mesmo número em capítulos diferentes são artigos distintos.
        def lei(texto_adct):
            arts = [
                {"numero": "5", "rotulo": "Art. 5º", "capitulo": "Cap. I",
                 "texto": "corpo", "hash": coletar.hash_texto("corpo")},
                {"numero": "5", "rotulo": "Art. 5º", "capitulo": "ADCT",
                 "texto": texto_adct, "hash": coletar.hash_texto(texto_adct)},
            ]
            return {"exemplo": {"id": "exemplo", "apelido": "Exemplo", "artigos": arts}}
        d = coletar.diff_pacotes(lei("adct velho"), lei("adct novo"))
        self.assertEqual(d["totais"], {"alterados": 1, "incluidos": 0, "removidos": 0})
        self.assertEqual(d["leis"]["exemplo"]["alterados"][0]["antes"]["capitulo"], "ADCT")

    def test_publicar_gera_pasta_e_diff_e_valida_hash(self):
        with tempfile.TemporaryDirectory() as tmp:
            data = Path(tmp) / "data"
            coletar.coletar(data, leis=[LEI_TESTE], buscar=buscar_exemplo)
            saida = Path(tmp) / "dist"
            resumo = publicar.publicar(data, saida, anterior_dir=data)
            self.assertEqual(resumo["leis"], 1)
            self.assertTrue((saida / "manifest.json").exists())
            self.assertTrue((saida / "leis" / "lei-exemplo.json").exists())
            diff = json.loads((saida / "diff.json").read_text("utf-8"))
            self.assertEqual(diff["totais"], {"alterados": 0, "incluidos": 0, "removidos": 0})
            # Hash adulterado barra a publicação.
            caminho = data / "leis" / "lei-exemplo.json"
            conteudo = json.loads(caminho.read_text("utf-8"))
            conteudo["artigos"][0]["texto"] = "texto adulterado"
            caminho.write_text(json.dumps(conteudo), encoding="utf-8")
            with self.assertRaises(SystemExit):
                publicar.publicar(data, Path(tmp) / "dist2")


if __name__ == "__main__":
    unittest.main()
