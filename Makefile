# Standard contract — CI and Claude only ever call these targets. Everything runs in containers.
.PHONY: setup dev lint test build up down logs

IMAGE ?= ghcr.io/athera-digital/athera-digital-website
TAG ?= dev
NODE := docker run --rm -u "$$(id -u):$$(id -g)" -e npm_config_cache=/tmp/.npm -v "$(CURDIR)":/app -w /app \
	node:24.23.0-alpine@sha256:c20202e30389495313c0525dea9595a486ff2b09dda6bdf40bf95706e2498a54
COMPOSE := IMAGE=$(IMAGE) TAG=$(TAG) docker compose

setup:   ## install dependencies (node_modules, for lint and editor support)
	$(NODE) npm ci

dev: setup   ## next dev on http://127.0.0.1:3000
	docker run --rm -it -u "$$(id -u):$$(id -g)" -p 127.0.0.1:3000:3000 -v "$(CURDIR)":/app -w /app \
		node:24.23.0-alpine@sha256:c20202e30389495313c0525dea9595a486ff2b09dda6bdf40bf95706e2498a54 \
		npx next dev -H 0.0.0.0

lint: setup   ## eslint (typecheck runs in next build)
	$(NODE) npm run lint

test: build   ## smoke test: run the image, every page must answer 200
	@set -e; id=$$(docker run -d --rm $(IMAGE):$(TAG)); trap 'docker stop $$id >/dev/null' EXIT; \
	for i in $$(seq 30); do [ "$$(docker inspect -f '{{.State.Health.Status}}' $$id)" = healthy ] && break; sleep 2; done; \
	for p in / /produk /produk/insight /produk/odoo /produk/agent /produk/analytics /layanan /tentang /kepatuhan /kontak /kontak/terkirim /privasi /syarat /sitemap.xml /robots.txt /icon.png /apple-icon.png /favicon.ico /brand/athera-mark-192.webp /brand/athera-wordmark-480.webp /unduh/product-knowledge.pdf /unduh/kartu-nama.pdf /unduh/kop-surat.pdf /unduh/kop-surat-kosong.pdf; do \
		code=$$(docker exec $$id node -e "fetch('http://127.0.0.1:3000$$p').then(r=>console.log(r.status))"); \
		echo "$$p $$code"; [ "$$code" = 200 ]; \
	done; \
	r=$$(docker exec $$id node -e "fetch('http://127.0.0.1:3000/buka-odoo?slug=demo',{redirect:'manual'}).then(r=>console.log(r.status,r.headers.get('location')))"); \
	echo "/buka-odoo?slug=demo $$r"; [ "$$r" = "303 https://demo.athera-digital.com/web/login" ]; \
	r=$$(docker exec $$id node -e "fetch('http://127.0.0.1:3000/buka-odoo?slug=evil.com%2F',{redirect:'manual'}).then(r=>console.log(r.status))"); \
	echo "/buka-odoo?slug=evil.com/ $$r"; [ "$$r" = 400 ]

build:   ## build the production image
	docker build -t $(IMAGE):$(TAG) .

up:
	$(COMPOSE) up -d

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f
