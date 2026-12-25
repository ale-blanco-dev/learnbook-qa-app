import http from 'node:http';
import { randomUUID } from 'node:crypto';

const pagos = new Map();
const llaves = new Map();

http.createServer(async (req, res) => {
  const responder = (estado, cuerpo) => {
    res.writeHead(estado, { 'content-type': 'application/json' });
    res.end(JSON.stringify(cuerpo));
  };
  const usuario = req.headers.authorization?.replace('Bearer ', '');
  if (req.url === '/salud') return responder(200, {});
  if (!usuario) return responder(401, {});

  if (req.method === 'POST' && req.url === '/pagos') {
    let texto = '';
    for await (const parte of req) texto += parte;
    const { cuenta, valor } = JSON.parse(texto);
    const llave = req.headers['idempotency-key'];
    if (!llave || typeof cuenta !== 'string' || typeof valor !== 'number' || valor <= 0) return responder(400, {});
    const previo = llaves.get(`${usuario}:${llave}`);
    if (previo) return previo.texto === texto ? responder(201, previo.pago) : responder(422, {});
    const pago = { id: randomUUID(), usuario, cuenta, valor };
    pagos.set(pago.id, pago);
    llaves.set(`${usuario}:${llave}`, { texto, pago });
    return responder(201, pago);
  }
  if (req.url === '/pagos') return responder(200, [...pagos.values()].filter((p) => p.usuario === usuario));
  const pago = pagos.get(req.url.split('/').pop());
  return pago?.usuario === usuario ? responder(200, pago) : responder(404, {});
}).listen(8097);
