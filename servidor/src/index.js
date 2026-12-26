// Mini chat para comprobar que Cloudflare funciona en cada país. No es Zona GG: se borra al terminar la prueba.
import { DurableObject } from "cloudflare:workers";
import { PAGINA } from "./pagina.js";

const RUTA = "/prueba-7k2m9x"; // solo entra quien tiene el enlace

export class Sala extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS mensajes (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, pais TEXT, texto TEXT, fecha INTEGER)");
  }
  async fetch(request) {
    if (this.ctx.getWebSockets().length >= 20) return new Response("Sala llena", { status: 503 });
    const [cliente, servidor] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(servidor);
    servidor.serializeAttachment({ pais: request.headers.get("x-pais") || "??", ultimo: 0 });
    servidor.send(JSON.stringify({ tipo: "historial", pais: request.headers.get("x-pais"), mensajes: this.ultimos() }));
    this.avisarConectados();
    return new Response(null, { status: 101, webSocket: cliente });
  }
  ultimos() {
    return this.sql.exec("SELECT nombre, pais, texto, fecha FROM mensajes ORDER BY id DESC LIMIT 30").toArray().reverse();
  }
  todos(dato, menos) {
    const t = JSON.stringify(dato);
    for (const s of this.ctx.getWebSockets()) if (s !== menos) try { s.send(t); } catch (_) {}
  }
  avisarConectados(menos) {
    this.todos({ tipo: "conectados", total: this.ctx.getWebSockets().filter(s => s !== menos).length }, menos);
  }
  webSocketMessage(ws, crudo) {
    if (typeof crudo !== "string" || crudo.length > 1000) return;
    let m;
    try { m = JSON.parse(crudo); } catch (_) { return; }
    if (!m || typeof m !== "object") return;
    if (m.tipo === "ping") { ws.send(JSON.stringify({ tipo: "pong", t: m.t })); return; }
    if (m.tipo !== "mensaje") return;
    const yo = ws.deserializeAttachment(), ahora = Date.now();
    if (ahora - yo.ultimo < 500) return; // contra el spam
    const texto = String(m.texto || "").trim().slice(0, 200), nombre = String(m.nombre || "").trim().slice(0, 20) || "Sin nombre";
    if (!texto) return;
    ws.serializeAttachment({ ...yo, ultimo: ahora });
    this.sql.exec("INSERT INTO mensajes (nombre, pais, texto, fecha) VALUES (?, ?, ?, ?)", nombre, yo.pais, texto, ahora);
    this.sql.exec("DELETE FROM mensajes WHERE id <= (SELECT MAX(id) FROM mensajes) - 100");
    this.todos({ tipo: "mensaje", nombre, pais: yo.pais, texto, fecha: ahora });
  }
  webSocketClose(ws) { this.avisarConectados(ws); }
  webSocketError(ws) { this.avisarConectados(ws); }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === RUTA) {
      return new Response(PAGINA, { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } });
    }
    if (url.pathname === RUTA + "/ws") {
      if (request.headers.get("Upgrade") !== "websocket") return new Response("Falta websocket", { status: 426 });
      if (request.headers.get("Origin") !== url.origin) return new Response("No", { status: 403 });
      const h = new Headers(request.headers);
      h.set("x-pais", (request.cf && request.cf.country) || "??");
      return env.SALA.get(env.SALA.idFromName("prueba")).fetch(new Request(request, { headers: h }));
    }
    return new Response("Zona GG", { status: 404 });
  }
};
