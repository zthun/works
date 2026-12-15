# Zthunworks Web

`@zthun/works-web` is the React application for Anthony Bonta’s portfolio.
Visitors can browse projects, open source repositories, and see which skills
Anthony used in each role. The site bundles its data and runs without an API
server.

You can view the live website at [zthunworks.com](https://zthunworks.com)

## Run with Docker

The published image serves the site with NGINX on port 80.

```sh
docker run --rm -p 127.0.0.1:4200:80 zthun/works-web
```

Open [http://127.0.0.1:4200](http://127.0.0.1:4200).
