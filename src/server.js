import http from "node:http";
import { buffer } from "./middlewares/buffer.js";
import { json } from "./middlewares/json.js";
import { routes } from "./routes.js";
import { extractQueryParams } from "./utils/extract-query-params.js";

const app = http.createServer(async (req, res) => {
  const { method, url } = req;
  json(req, res);
  await buffer(req, res);

  const route = routes.find((route) => {
    return route.method === method && route.path.test(url);
  });

  if (route) {
    const routeParams = req.url.match(route.path);

    const { query, ...params } = routeParams.groups;

    req.params = params;
    req.query = query ? extractQueryParams(query) : null;

    return route.handler(req, res);
  }

  return res.writeHead(404).end("Recurso não encontrado.");
});

app.listen(3333, () => console.log("Iniciando servidor na porta 3333..."));
