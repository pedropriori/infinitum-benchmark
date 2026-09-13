#!/usr/bin/env bash
# Sincroniza os repos type=repo de sources.tsv em sources/:
#   - se o diretório não existe, clona
#   - se já existe, faz pull --ff-only
# Itens type=site são ignorados (não há o que clonar).
# Roda em paralelo. Uso: ./sync.sh
#
# Adaptado de update.sh (oalanicolas/OS, CC0-1.0).

set -u
cd "$(dirname "$0")"

manifest="sources.tsv"
dest="sources"
if [ ! -f "$manifest" ]; then
  echo "manifesto não encontrado: $manifest" >&2
  exit 1
fi
mkdir -p "$dest"

sync_repo() {
  local name="$1" url="$2" branch="$3"
  local tmp
  tmp=$(mktemp)
  if [ -d "$dest/$name/.git" ]; then
    if git -C "$dest/$name" pull --ff-only >"$tmp" 2>&1; then
      if grep -q "Already up to date" "$tmp"; then
        echo "[=] $name"
      else
        echo "[↑] $name"
      fi
      rm -f "$tmp"
      return 0
    fi
    echo "[x] $name (pull)"
    sed 's/^/    /' "$tmp"
    rm -f "$tmp"
    return 1
  else
    if git clone --branch "$branch" "$url" "$dest/$name" >"$tmp" 2>&1; then
      echo "[+] $name"
      rm -f "$tmp"
      return 0
    fi
    echo "[x] $name (clone)"
    sed 's/^/    /' "$tmp"
    rm -f "$tmp"
    return 1
  fi
}
export -f sync_repo

echo "Sincronizando repos (type=repo) a partir de $manifest..."
echo ""

while IFS=$'\t' read -r name type url category status branch; do
  [ -z "${name:-}" ] && continue
  case "$name" in \#*) continue ;; esac
  [ "$type" != "repo" ] && continue
  sync_repo "$name" "$url" "$branch" &
done < "$manifest"
wait

echo ""
echo "Concluído."
echo "Legenda: [+] clonado · [↑] atualizado · [=] up-to-date · [x] erro"
echo "Itens type=site não são clonados — inventário deles é feito por visita ao vivo (ver .claude/skills/bench/tasks/inventory.md)."
