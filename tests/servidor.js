const http = require("http");
const fs = require("fs");
const path = require("path");

const raiz = path.resolve(__dirname, "..");
const tipos = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
};

http
  .createServer((requisicao, resposta) => {
    const url = new URL(requisicao.url, "http://127.0.0.1");
    const caminhoPedido = url.pathname === "/" ? "/index.html" : url.pathname;
    const caminhoArquivo = path.resolve(raiz, `.${decodeURIComponent(caminhoPedido)}`);

    if (!caminhoArquivo.startsWith(raiz)) {
      resposta.writeHead(403);
      resposta.end("Acesso negado");
      return;
    }

    fs.readFile(caminhoArquivo, (erro, conteudo) => {
      if (erro) {
        resposta.writeHead(404);
        resposta.end("Arquivo não encontrado");
        return;
      }

      const tipo = tipos[path.extname(caminhoArquivo)] || "application/octet-stream";
      resposta.writeHead(200, { "Content-Type": tipo });
      resposta.end(conteudo);
    });
  })
  .listen(4173, "127.0.0.1");
