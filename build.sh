docker build . -t service:local
docker run --rm -p 3000:3000 --cpus=1 -e SITE_URL=http://127.0.0.1:3000 service:local
