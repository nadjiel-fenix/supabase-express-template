import http from "http";
import app from "./app";
// import wss from "./wss";
import config from "./config/config";

const server = http.createServer(app);
// wss(server);

server.listen({ port: config.port }, () => {
  console.log(`Server running on port ${config.port}`);
});
