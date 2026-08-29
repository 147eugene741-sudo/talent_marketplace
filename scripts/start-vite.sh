#!/usr/bin/env bash
set -euo pipefail
cd /workspace

if curl -sf http://127.0.0.1:5173/ >/dev/null; then
  echo "Vite already listening on :5173"
  exit 0
fi

nohup pnpm exec vite --host 0.0.0.0 --port 5173 >/tmp/vite-dev.log 2>&1 &
echo $! >/tmp/vite-dev.pid

for _ in $(seq 1 30); do
  if curl -sf http://127.0.0.1:5173/ >/dev/null; then
    echo "Vite ready on http://127.0.0.1:5173/"
    exit 0
  fi
  sleep 1
done

echo "Vite failed to become ready" >&2
tail -n 50 /tmp/vite-dev.log >&2 || true
exit 1
