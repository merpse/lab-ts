import http from "node:http";

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const server = http.createServer((_req, res) => {
res.writeHead(200, { "Content-Type": "application/json" });
res.end(JSON.stringify({ message: "TypeScript service is running" }));
});

server.listen(PORT, () => {
console.log("Server listening on port " + PORT);
});
