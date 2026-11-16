# Деплой strah.fun (main-site)

## Как устроено
Caddy (`/etc/caddy/Caddyfile`, блок `strah.fun`) → `reverse_proxy 127.0.0.1:PORT` → docker-контейнер с nginx + собранным `dist/`.

Порты:
- **8087** — контейнер `main-site` (прод от 20.07.2026, образ `main-site-optimized:backup-20261116`)
- **8095** — контейнер `main-site-draft` (образ `main-site-optimized:draft-20261116`), **активен с 16.11.2026**
- **8089** — `main-site-dev`

## Деплой изменений
```
cd /root/apps/sites/main-site
npm run build
docker build -t main-site-optimized:YYYYMMDD .
docker rm -f main-site-draft
docker run -d --name main-site-draft --restart unless-stopped -p 127.0.0.1:8095:80 main-site-optimized:YYYYMMDD
```
Caddyfile трогать не нужно — блок `strah.fun` уже смотрит на 8095.

## Откат на прод от 20.07.2026
```
sed -i 's/reverse_proxy 127.0.0.1:8095/reverse_proxy 127.0.0.1:8087/' /etc/caddy/Caddyfile
systemctl reload caddy
```
Контейнер `main-site` на 8087 продолжает работать, образ `backup-20261116` на месте.
Бэкапы: `/etc/caddy/Caddyfile.bak-draft-20261116`, `docker-inspect-main-site-20261116.json`.

## Черновики статей (`draft: true`)
В `src/seo/articles.ts` флаг `draft: true` даёт:
- `<meta name="robots" content="noindex, follow">` на странице;
- отсутствие URL в `sitemap.xml`;
- отсутствие в блоке «Читайте также».

Снимать флаг только после вычитки текста и добавления изображений.
