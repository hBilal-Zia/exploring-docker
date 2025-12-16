import { createServer, IncomingMessage, ServerResponse } from "http";

const PORT = 3000;

const server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(
      {
        ssucess: true,
        message: "Hello from node Http Server",
        timeStamp: Date.now()
      }
    ));
  }
);

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});