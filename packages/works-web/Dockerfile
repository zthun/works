FROM node:lts-alpine AS works-web-install
ARG VERSION=latest
RUN npm install -g @zthun/works-web@${VERSION}

FROM nginx:mainline-alpine AS works-web
COPY --from=works-web-install /usr/local/lib/node_modules/@zthun/works-web/dist/. /usr/share/nginx/html/
