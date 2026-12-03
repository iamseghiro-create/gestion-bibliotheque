#!/bin/bash
# Démarre une instance MySQL locale pour le projet (port 3307)
set -e
export PATH="/opt/homebrew/bin:$PATH"

DATADIR="/tmp/mysql-biblio-data"
SOCK="/tmp/mysql-biblio.sock"
PIDFILE="/tmp/mysql-biblio.pid"
PORT=3307
LOG="/tmp/mysql-biblio.log"

if mysqladmin --socket="$SOCK" ping &>/dev/null; then
  echo "MySQL déjà démarré (port $PORT)"
  mysql -uroot --socket="$SOCK" -e "CREATE DATABASE IF NOT EXISTS bibliotheque CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
  exit 0
fi

if [[ ! -d "$DATADIR/mysql" ]]; then
  echo "Initialisation du datadir..."
  rm -rf "$DATADIR"
  mkdir -p "$DATADIR"
  mysqld --initialize-insecure --datadir="$DATADIR"
  sleep 1
fi

echo "Démarrage MySQL sur le port $PORT..."
mysqld \
  --datadir="$DATADIR" \
  --socket="$SOCK" \
  --port=$PORT \
  --pid-file="$PIDFILE" \
  --mysqlx=0 \
  --bind-address=127.0.0.1 \
  >>"$LOG" 2>&1 &

for i in {1..30}; do
  if mysqladmin --socket="$SOCK" ping &>/dev/null; then
    break
  fi
  sleep 0.4
done

if ! mysqladmin --socket="$SOCK" ping &>/dev/null; then
  echo "Échec du démarrage MySQL — voir $LOG"
  exit 1
fi

mysql -uroot --socket="$SOCK" -e "CREATE DATABASE IF NOT EXISTS bibliotheque CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
echo "OK — MySQL prêt (port $PORT, base bibliotheque)"
