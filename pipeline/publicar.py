#!/usr/bin/env python3
"""Gera o pacote publicável de leis da Lexia (0.2.1).

Copia manifest.json + leis/<id>.json de data/ para uma pasta de saída
pronta para hospedagem estática qualquer (GitHub, Cloudflare, Drive…),
valida os hashes antes e grava diff.json contra um pacote anterior
opcional. Não envia nada para fora: só prepara a pasta local.

Uso:
    python3 pipeline/publicar.py --saida dist-pacote
    python3 pipeline/publicar.py --saida dist-pacote --anterior data-anterior

O app confere <base>/manifest.json e baixa só <base>/leis/<id>.json
das leis cujo hash mudou, validando hash por artigo e da lei.
Somente biblioteca padrão.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import coletar  # noqa: E402


def validar_pacote(manifest: dict, leis: dict[str, dict]) -> list[str]:
    """Confere contagem e hashes; retorna lista de problemas (vazia = ok)."""
    problemas = []
    for item in manifest.get("leis", []):
        lei = leis.get(item["id"])
        if lei is None:
            problemas.append(f"{item['id']}: arquivo da lei ausente")
            continue
        artigos = lei.get("artigos", [])
        if len(artigos) != item.get("artigos"):
            problemas.append(
                f"{item['id']}: manifest diz {item.get('artigos')} artigos, "
                f"arquivo tem {len(artigos)}"
            )
        for artigo in artigos:
            if artigo.get("hash") != coletar.hash_texto(artigo.get("texto", "")):
                problemas.append(f"{item['id']} {artigo.get('rotulo')}: hash do artigo não confere")
                break
        if item.get("hash") != coletar.hash_conjunto(artigos):
            problemas.append(f"{item['id']}: hash da lei não confere")
    return problemas


def publicar(data_dir: Path, saida: Path, anterior_dir: Path | None = None) -> dict:
    manifest, leis = coletar.ler_pacote_dir(data_dir)
    if not manifest:
        raise SystemExit(f"manifest não encontrado em {data_dir}")
    problemas = validar_pacote(manifest, leis)
    if problemas:
        raise SystemExit("pacote inválido, nada publicado:\n- " + "\n- ".join(problemas))

    saida = Path(saida)
    (saida / "leis").mkdir(parents=True, exist_ok=True)
    for item in manifest["leis"]:
        conteudo = leis[item["id"]]
        coletar._gravar_atomico(
            saida / item.get("arquivo", f"leis/{item['id']}.json"),
            json.dumps(conteudo, ensure_ascii=False, indent=2) + "\n",
        )
    manifest_publicado = {
        "schema": 1,
        **manifest,
        "total_artigos": sum(i["artigos"] for i in manifest["leis"]),
    }
    coletar._gravar_atomico(
        saida / "manifest.json",
        json.dumps(manifest_publicado, ensure_ascii=False, indent=2) + "\n",
    )

    diff = None
    if anterior_dir:
        manifest_antes, leis_antes = coletar.ler_pacote_dir(anterior_dir)
        diff = coletar.diff_pacotes(
            leis_antes,
            leis,
            versao_antes=(manifest_antes or {}).get("versao"),
            versao_depois=manifest["versao"],
        )
        coletar._gravar_atomico(
            saida / "diff.json",
            json.dumps(diff, ensure_ascii=False, indent=2) + "\n",
        )

    return {
        "versao": manifest["versao"],
        "leis": len(manifest["leis"]),
        "artigos": sum(i["artigos"] for i in manifest["leis"]),
        "diff": diff["totais"] if diff else None,
        "saida": str(saida),
    }


def main(argv: list[str] | None = None) -> int:
    base = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Prepara o pacote publicável de leis da Lexia.")
    parser.add_argument("--data-dir", type=Path, default=base / "data")
    parser.add_argument("--saida", type=Path, default=base / "dist-pacote")
    parser.add_argument("--anterior", type=Path, default=None,
                        help="pasta do pacote anterior para gerar diff.json")
    args = parser.parse_args(argv)
    resumo = publicar(args.data_dir, args.saida, args.anterior)
    print(
        f"Pacote publicável {resumo['versao']}: {resumo['leis']} leis, "
        f"{resumo['artigos']} artigos -> {resumo['saida']}"
    )
    if resumo["diff"]:
        d = resumo["diff"]
        print(f"Diff vs. anterior: {d['alterados']} alterados, "
              f"{d['incluidos']} incluídos, {d['removidos']} removidos")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
