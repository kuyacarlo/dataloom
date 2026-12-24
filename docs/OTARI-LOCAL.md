# Testing Otari locally without paying (optional; not the default)

> DataLoom now defaults to OpenRouter (`https://openrouter.ai/api/v1`, model
> `google/gemma-4-31b-it:free`). This document is kept only as an optional
> self-hosted Otari test path for the vendored runtime's Otari support.

The hosted Otari key in `.env` passes the key check but its account returned
`402 Insufficient funds` for real model requests. Otari is open source, so the
same OpenAI-compatible gateway can be run locally in front of the existing
Ollama daemon with zero-priced local models. This tests the Otari request/response
contract without buying credits.

Reference: `agentic-web/docs/providers/otari.md` ("Self-hosted Otari with local
models").

## Tested local setup (2026-12-25)

Requirements on this host: `podman`, `ollama` listening on `127.0.0.1:11434`,
and an existing local Ollama model (this test used `qwen3.5:4b-32k`).

```sh
mkdir -p /tmp/otari-local && cd /tmp/otari-local
(umask 077; python3 -c "import secrets; print('OTARI_LOCAL_API_KEY=tk-' + secrets.token_urlsafe(36))" > key.env)
cat > config.yml <<'YAML'
database_url: "sqlite+aiosqlite:////tmp/otari.db"
default_pricing: true
providers:
  ollama:
    api_base: "http://127.0.0.1:11434"
    models: [qwen3.5:4b-32k]
pricing:
  "ollama:qwen3.5:4b-32k":
    input_price_per_million: 0
    output_price_per_million: 0
cors_allow_origins:
  - "*"
api_keys:
  local-test:
    secret: ${OTARI_LOCAL_API_KEY}
    user_id: local-test
YAML
set -a; . ./key.env; set +a
export OTARI_CONFIG_YAML="$(cat config.yml)"
podman run -d --rm --name dataloom-otari --network=host \
  --env OTARI_LOCAL_API_KEY --env OTARI_CONFIG_YAML \
  docker.io/mzdotai/otari:0.36.0 otari serve
```

`--network=host` lets the container reach Ollama bound on `127.0.0.1:11434`.
Otari listens on `http://127.0.0.1:8000` in this mode.

## Verified checks

Listed models (no payment):

```sh
curl -sS -H "Authorization: Bearer $OTARI_LOCAL_API_KEY" \
  http://127.0.0.1:8000/api/v1/models
```

The catalog returned seven local models and showed
`alibaba/qwen3.5-4b-32k` with `pricing_source: "configured"` at zero input/output
price. A chat completion through Otari succeeded:

```sh
curl -sS -H "Authorization: Bearer $OTARI_LOCAL_API_KEY" \
  -H 'Content-Type: application/json' \
  http://127.0.0.1:8000/api/v1/chat/completions \
  -d '{"model":"alibaba/qwen3.5-4b-32k","messages":[{"role":"user","content":"Reply with exactly: OK"}],"max_tokens":200}'
```

The response contained `"content": "OK"`, `model: alibaba/qwen3.5-4b-32k`, and
`finish_reason: stop`. The first local request took about 63 seconds on this
laptop because the model is slower than hosted inference; use a short prompt and
allow at least 90 seconds when testing the UI.

## Point the browser assistant at it

In the page's **⚙ AI model settings**:

- API key: the value after `OTARI_LOCAL_API_KEY=` in `/tmp/otari-local/key.env`
- Provider URL: `http://127.0.0.1:8000/api/v1`
- Model: `alibaba/qwen3.5-4b-32k`

Save and start. The static page can call `http://127.0.0.1` from localhost or
HTTPS (browser mixed-content rules exempt localhost/loopback). This local Otari
gateway is for integration testing only; keep the manifest's default router on
hosted `https://api.otari.ai/api/v1` for submission so the official checker and
visitors use hosted Otari/BYOK.

## Notes and cleanup

- The official conformance checker only knows hosted provider key environment
  variables (`CONFORMANCE_OTARI_API_KEY`, etc.); it does not accept a custom
  localhost router as a real-key test. Use `--scripted-only` for conformance and
  the local Otari request/UI as the real-model integration test.
- `OTARI_MASTER_KEY` and provider pepper warnings are printed on first run; do
  not copy them into docs or screenshots.
- Stop and remove the test container with `podman rm -f dataloom-otari`; delete
  `/tmp/otari-local/key.env` if you rotated or shared it.
