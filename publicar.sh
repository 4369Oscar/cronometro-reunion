#!/bin/sh
# Ejecutar antes de cada commit: marca la versión para que la aplicación muestre «Actualizar»
cd "$(dirname "$0")" || exit 1
V=$(date -u +%Y%m%d-%H%M%S)
sed -i "s/<meta name=\"version\" content=\"[0-9-]*\"/<meta name=\"version\" content=\"$V\"/" index.html
printf '{"v":"%s"}\n' "$V" > version.json
grep -c "content=\"$V\"" index.html
