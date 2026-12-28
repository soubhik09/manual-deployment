#!/bin/bash
set -e

cd ~/manual-deployment
git fetch origin main
git reset --hard origin/main
npm ci --omit=dev
pm2 restart my-server --update-env

for i in 1 2 3 4 5 6 7 8 9 10; do
  if curl -fs http://localhost:3000/health; then
    echo " Deploy ho gaya"
    exit 0
  fi
  sleep 1
done

echo "Health check fail. Logs dekho: pm2 logs my-backend"
exit 1