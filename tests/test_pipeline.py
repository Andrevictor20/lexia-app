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
    "fonte_url": "https://www.planalto.gov.br/exemplo.htm",
    "minimo_esperado": 3,
}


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
        conteudo = json.loads(
            (self.data / entrada["arquivo"]).read_text("utf-8")
        )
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


if __name__ == "__main__":
    unittest.main()
