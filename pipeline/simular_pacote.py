#!/usr/bin/env python3
"""Gera um pacote NOVO simulado para a prova local da atualização (0.2.1).

Copia data/ e faz UMA alteração controlada e marcada no CDC art. 49
(texto de simulação, nunca vai para o pacote real), recalcula hashes
e sobe a versão do manifest. Serve para exercitar, com servidor
local, o caminho inteiro: app confere manifest, baixa só o CDC,
valida hash, aplica e mostra antes/depois no Diário da lei.

Uso: python3 pipeline/simular_pacote.py --saida /tmp/pacote-simulado
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import coletar  # noqa: E402
import publicar  # noqa: E402

MARCA = " (redação simulada para teste de atualização)"


def simular(data_dir: Path, saida: Path) -> dict:
    manifest, leis = coletar.ler_pacote_dir(data_dir)
    if not manifest:
        raise SystemExit(f"manifest não encontrado em {data_dir}")
    cdc = leis["cdc"]
    alvo = next(a for a in cdc["artigos"] if str(a["numero"]) == "49")
    if MARCA.strip() not in alvo["texto"]:
        alvo["texto"] = alvo["texto"].rstrip() + MARCA
    alvo["hash"] = coletar.hash_texto(alvo["texto"])
    cdc["conferido_em"] = "2027-01-02"

    novo_manifest = json.loads(json.dumps(manifest))
    novo_manifest["versao"] = "2027.01.02-1"
    novo_manifest["gerado_em"] = "2027-01-02T09:00:00-03:00"
    for item in novo_manifest["leis"]:
        if item["id"] == "cdc":
            item["hash"] = coletar.hash_conjunto(cdc["artigos"])
            item["conferido_em"] = "2027-01-02"

    if saida.exists():
        shutil.rmtree(saida)
    (saida / "leis").mkdir(parents=True)
    for item in novo_manifest["leis"]:
        coletar._gravar_atomico(
            saida / item["arquivo"],
            json.dumps(leis[item["id"]], ensure_ascii=False, indent=2) + "\n",
        )
    coletar._gravar_atomico(
        saida / "manifest.json",
        json.dumps(novo_manifest, ensure_ascii=False, indent=2) + "\n",
    )
    problemas = publicar.validar_pacote(novo_manifest, leis)
    if problemas:
        raise SystemExit("pacote simulado inválido: " + "; ".join(problemas))
    return {"versao": novo_manifest["versao"], "saida": str(saida)}


def main() -> int:
    base = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Pacote simulado para prova local.")
    parser.add_argument("--data-dir", type=Path, default=base / "data")
    parser.add_argument("--saida", type=Path, default=Path("/tmp/pacote-simulado"))
    args = parser.parse_args()
    resumo = simular(args.data_dir, args.saida)
    print(f"Pacote simulado {resumo['versao']} -> {resumo['saida']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
