#!/usr/bin/env python3
"""Sincroniza o estúdio com a biblioteca central de skills, travada em um commit.

A leitura acontece sempre pelo snapshot validado em `biblioteca/`, no commit
registrado em `config/skills-lock.json`. A biblioteca local só é usada para
travar um commit novo (depois de revisão) ou para recuperar o snapshot.

  python3 sync_biblioteca.py status                 # commit travado x commit atual da main
  python3 sync_biblioteca.py travar                 # copia da main aprovada e grava o lock
  python3 sync_biblioteca.py verificar              # integridade do snapshot (sai 1 se falhar)
  python3 sync_biblioteca.py resolver <nível|formato> [--rede]

Somente biblioteca padrão do Python.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import subprocess
import sys
import urllib.request
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
CONFIG = SKILL_DIR / "config" / "skills-ref.json"


def carregar_config() -> dict:
    return json.loads(CONFIG.read_text(encoding="utf-8"))


CFG = carregar_config()
LOCK = SKILL_DIR / CFG.get("lock_file", "config/skills-lock.json")
SNAP = SKILL_DIR / CFG.get("snapshot_dir", "biblioteca")
BRANCH = CFG["central_library"]["default_branch"]
RAW = CFG["central_library"]["raw_url_template"]


def raiz_do_repo() -> Path | None:
    for p in [SKILL_DIR, *SKILL_DIR.parents]:
        if (p / ".git").exists():
            return p
    return None


def git(lib: Path, *args: str, binario: bool = False):
    r = subprocess.run(["git", "-C", str(lib), *args], capture_output=True)
    if r.returncode != 0:
        return None
    return r.stdout if binario else r.stdout.decode("utf-8").strip()


def resolver_biblioteca() -> Path | None:
    """SKILLS_REPO_PATH -> checkout irmão ../skills. Nunca caminho fixo de máquina."""
    candidatos = []
    if os.environ.get("SKILLS_REPO_PATH"):
        candidatos.append(Path(os.environ["SKILLS_REPO_PATH"]).expanduser())
    raiz = raiz_do_repo()
    if raiz:
        candidatos.append(raiz.parent / "skills")
    for c in candidatos:
        if c.is_dir() and git(c, "rev-parse", "--git-dir") is not None and (c / "skills").is_dir():
            return c.resolve()
    return None


def ref_aprovada(lib: Path) -> str:
    """origin/main quando existir (o que já passou por PR), senão main local."""
    remoto = f"origin/{BRANCH}"
    return remoto if git(lib, "rev-parse", "--verify", "--quiet", remoto) else BRANCH


def arquivos_necessarios() -> list[str]:
    s: set[str] = set()
    for nivel in CFG["production_tiers"].values():
        s.update(f"skills/{n}/SKILL.md" for n in nivel.get("central_skills", []))
        s.update(nivel.get("mandatory_references", []))
    for caminhos in CFG["format_routing"].values():
        s.update(caminhos)
    return sorted(s)


def arquivos_do_alvo(alvo: str) -> list[str]:
    if alvo in CFG["production_tiers"]:
        n = CFG["production_tiers"][alvo]
        return [f"skills/{x}/SKILL.md" for x in n.get("central_skills", [])] + n.get("mandatory_references", [])
    if alvo in CFG["format_routing"]:
        return list(CFG["format_routing"][alvo])
    opcoes = ", ".join([*CFG["production_tiers"], *CFG["format_routing"]])
    sys.exit(f"alvo desconhecido: {alvo}. Use um nível ou formato: {opcoes}")


def hash_normalizado(dados: bytes) -> str:
    # Normaliza CRLF para o hash não depender de core.autocrlf da máquina.
    return hashlib.sha256(dados.replace(b"\r\n", b"\n")).hexdigest()


def ler_lock() -> dict | None:
    return json.loads(LOCK.read_text(encoding="utf-8")) if LOCK.exists() else None


def snapshot_ok(rel: str, lock: dict) -> bool:
    f = SNAP / rel
    return f.is_file() and hash_normalizado(f.read_bytes()) == lock["arquivos"].get(rel)


def gravar_snapshot(rel: str, dados: bytes) -> None:
    f = SNAP / rel
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_bytes(dados)


# ---------------------------------------------------------------- comandos

def cmd_status(_a) -> int:
    lock, lib = ler_lock(), resolver_biblioteca()
    print(f"lock: {lock['commit'][:10]} ({lock['ref']}, {lock['commit_data']})" if lock else "lock: ausente")
    if not lib:
        print("biblioteca local: não encontrada (SKILLS_REPO_PATH ou ../skills). Leitura segue pelo snapshot.")
        return 0
    ref = ref_aprovada(lib)
    atual = git(lib, "rev-parse", ref)
    print(f"biblioteca: {lib}  {ref} = {atual[:10]}")
    if lock and atual != lock["commit"]:
        if git(lib, "cat-file", "-e", lock["commit"] + "^{commit}") is None:
            print("o commit travado não existe neste checkout (rode git fetch).")
            return 0
        n = git(lib, "rev-list", "--count", f"{lock['commit']}..{atual}")
        mud = git(lib, "diff", "--name-only", lock["commit"], atual, "--", *arquivos_necessarios()) or ""
        print(f"main avançou {n} commit(s). Arquivos usados pelo estúdio que mudaram:")
        print("\n".join(f"  {m}" for m in mud.splitlines()) or "  nenhum")
        print("Revise as mudanças e rode `travar` para adotar.")
    elif lock:
        print("snapshot em dia com a main aprovada.")
    return 0


def cmd_travar(a) -> int:
    lib = resolver_biblioteca()
    if not lib:
        sys.exit("biblioteca local não encontrada; defina SKILLS_REPO_PATH ou clone em ../skills.")
    ref = a.ref or ref_aprovada(lib)
    aprovado = ref in (BRANCH, f"origin/{BRANCH}")
    if not aprovado and not a.aceitar_nao_aprovado:
        sys.exit(f"{ref} não é a main aprovada. Use --aceitar-nao-aprovado só para revisão local.")
    sha = git(lib, "rev-parse", ref)
    if not sha:
        sys.exit(f"ref inexistente: {ref}")
    faltando, hashes, conteudo = [], {}, {}
    for rel in arquivos_necessarios():
        dados = git(lib, "show", f"{sha}:{rel}", binario=True)
        if dados is None:
            faltando.append(rel)
            continue
        conteudo[rel], hashes[rel] = dados, hash_normalizado(dados)
    if faltando:
        print("Caminhos mapeados em skills-ref.json que não existem nesse commit:")
        print("\n".join(f"  {f}" for f in faltando))
        return 1
    # Troca o snapshot inteiro: nada fica de um commit anterior.
    for velho in SNAP.rglob("*") if SNAP.exists() else []:
        if velho.is_file() and velho.name != "LEIA-ME.md" and velho.relative_to(SNAP).as_posix() not in conteudo:
            velho.unlink()
    for rel, dados in conteudo.items():
        gravar_snapshot(rel, dados)
    (SNAP / "LEIA-ME.md").write_text(
        "Cópia somente leitura da biblioteca central no commit de `../config/skills-lock.json`.\n"
        "Não edite aqui: melhore a skill no repositório de skills e rode `scripts/sync_biblioteca.py travar`.\n",
        encoding="utf-8",
    )
    lock = {
        "schema_version": 1,
        "repositorio": CFG["central_library"]["repository"],
        "ref": ref,
        "aprovado": aprovado,
        "commit": sha,
        "commit_data": git(lib, "show", "-s", "--format=%cs", sha),
        "travado_em": dt.date.today().isoformat(),
        "arquivos": hashes,
    }
    LOCK.write_text(json.dumps(lock, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"travado em {sha[:10]} ({ref}); {len(hashes)} arquivos no snapshot.")
    return 0


def cmd_verificar(_a) -> int:
    lock = ler_lock()
    if not lock:
        print("lock ausente: rode `travar`.")
        return 1
    erros = [f"não travado: {r}" for r in arquivos_necessarios() if r not in lock["arquivos"]]
    erros += [f"snapshot divergente ou ausente: {r}" for r in lock["arquivos"] if not snapshot_ok(r, lock)]
    if not lock.get("aprovado"):
        erros.append(f"lock aponta para ref não aprovada: {lock['ref']}")
    print("\n".join(erros) if erros else f"ok: {len(lock['arquivos'])} arquivos íntegros em {lock['commit'][:10]}.")
    return 1 if erros else 0


def cmd_resolver(a) -> int:
    lock = ler_lock()
    if not lock:
        sys.exit("lock ausente: rode `travar` com a biblioteca disponível.")
    lib, sha, saida, indisponiveis = resolver_biblioteca(), lock["commit"], [], []
    for rel in arquivos_do_alvo(a.alvo):
        origem = "snapshot"
        if not snapshot_ok(rel, lock):
            dados = git(lib, "show", f"{sha}:{rel}", binario=True) if lib else None
            origem = "recuperado do git local"
            if dados is None and a.rede:
                try:
                    with urllib.request.urlopen(RAW.format(commit=sha, rel_path=rel), timeout=15) as r:
                        dados, origem = r.read(), "recuperado do GitHub (somente leitura)"
                except OSError:
                    dados = None
            if dados is not None and hash_normalizado(dados) == lock["arquivos"].get(rel):
                gravar_snapshot(rel, dados)
            else:
                indisponiveis.append(rel)
                continue
        saida.append((rel, origem))
    print(f"biblioteca central @ {sha[:10]} ({lock['ref']}, {lock['commit_data']}) para '{a.alvo}':")
    for rel, origem in saida:
        print(f"  {(SNAP / rel).as_posix()}  [{origem}]")
    if lib:
        atual = git(lib, "rev-parse", ref_aprovada(lib))
        if atual and atual != sha:
            print(f"aviso: a main aprovada está em {atual[:10]}. Rode `status` e revise antes de `travar`.")
    if indisponiveis:
        print("INDISPONÍVEL (declare na entrega que estas referências centrais não foram aplicadas):")
        print("\n".join(f"  {r}" for r in indisponiveis))
        return 2
    return 0


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("status").set_defaults(f=cmd_status)
    t = sub.add_parser("travar")
    t.add_argument("--ref", help="padrão: origin/main ou main")
    t.add_argument("--aceitar-nao-aprovado", action="store_true")
    t.set_defaults(f=cmd_travar)
    sub.add_parser("verificar").set_defaults(f=cmd_verificar)
    r = sub.add_parser("resolver")
    r.add_argument("alvo")
    r.add_argument("--rede", action="store_true", help="permite recuperar do GitHub no commit travado")
    r.set_defaults(f=cmd_resolver)
    a = p.parse_args()
    return a.f(a)


if __name__ == "__main__":
    sys.exit(main())
