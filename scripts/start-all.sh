#!/bin/bash
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export JAVA_HOME="${JAVA_HOME:-/Library/Java/JavaVirtualMachines/jdk-25.jdk/Contents/Home}"
export PATH="$JAVA_HOME/bin:/opt/homebrew/bin:$PATH"

"$ROOT/scripts/start-mysql.sh"

echo "Démarrage du backend Spring Boot..."
(cd "$ROOT/backend" && ./mvnw spring-boot:run) &
BACKEND_PID=$!

echo "Démarrage du frontend Angular..."
(cd "$ROOT/frontend" && npm start -- --host 127.0.0.1 --port 4200) &
FRONTEND_PID=$!

echo "Backend PID=$BACKEND_PID | Frontend PID=$FRONTEND_PID"
echo "API  : http://localhost:8080"
echo "UI   : http://localhost:4200"
wait
