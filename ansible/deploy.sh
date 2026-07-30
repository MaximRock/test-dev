#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "=== Сборка Astro проекта ==="
npm run build

echo ""
echo "=== Запуск Ansible плейбука ==="
EXTRA=""
if [ -f ansible/vars.yml ]; then
  echo "   → загружены переменные из ansible/vars.yml"
  EXTRA="--extra-vars @ansible/vars.yml"
fi
ansible-playbook $EXTRA ansible/playbook.yml
