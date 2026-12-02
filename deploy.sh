#!/usr/bin/env sh
# Deploy de produção do Axios Calc na VPS da Sola (ver _padroes/ambientes/SOLA.md).
# Rodar NA VPS, na pasta do projeto:
#
#   cd /opt/stacks/solasoftware/axios-calc && sudo sh deploy.sh
#
# As VPS da Geti e da Sola usam os mesmos nomes de compose e certresolver, então subir na
# máquina errada não dá erro, só fica errado. Por isso as duas guardas abaixo.
set -e
cd "$(dirname "$0")"

ESPERADO=sola
HOST_ESPERADO=srv1394604

falha() { echo "ABORTADO: $1" >&2; exit 1; }

[ "$(hostname)" = "$HOST_ESPERADO" ] || falha "hostname é '$(hostname)', a VPS da Sola é '$HOST_ESPERADO'."
[ -f ./.env ] || falha ".env não encontrado em $(pwd). Copie o .env.example e preencha."

ler() { grep -E "^$1=" ./.env | tail -n 1 | cut -d= -f2- | tr -d '\r"'"'"; }
DEPLOY_ENV=$(ler DEPLOY_ENV)
[ "$DEPLOY_ENV" = "$ESPERADO" ] || falha "o .env diz DEPLOY_ENV='$DEPLOY_ENV', mas este projeto é '$ESPERADO'."

docker network inspect proxy_net >/dev/null 2>&1 || falha "rede proxy_net não existe (o Traefik da Sola está no ar?)."

git pull --ff-only
mkdir -p data

echo "Ambiente: $DEPLOY_ENV | host: $(hostname) | commit: $(git rev-parse --short HEAD) | domínio: axios.solasoftware.com.br"
printf "Confirma? [s/N] "
read -r RESP
[ "$RESP" = "s" ] || { echo "Cancelado."; exit 1; }

docker compose up -d --build
docker compose ps
