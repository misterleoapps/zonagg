export const PAGINA = `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, interactive-widget=resizes-content">
<title>Mini chat de prueba – Zona GG</title><meta name="theme-color" content="#050805">
<style>
*{box-sizing:border-box}html,body{height:100%}
body{margin:0;background:#050805;color:#E8FFE3;font:16px/1.35 system-ui,sans-serif}
main{max-width:440px;height:100dvh;margin:0 auto;padding:16px 18px;display:flex;flex-direction:column;gap:10px}
h1{margin:0;color:#39FF14;font-size:20px}
#estado{padding:10px 14px;border:1px solid #1F3A1F;border-radius:12px;background:#0A120A;font-weight:600}
#estado.si{border-color:#39FF14;color:#39FF14}#estado.no{border-color:#FF6B6B;color:#FF6B6B}
#lista{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.m{align-self:flex-start;max-width:88%;padding:8px 12px;border-radius:14px;background:#0E1A0E;border:1px solid #1F3A1F;overflow-wrap:anywhere}
.m b{display:block;font-size:13px;color:#39FF14}.m small{color:#7FA87A}
form{display:flex;gap:8px}input{min-width:0;height:48px;padding:0 14px;border-radius:12px;border:1px solid #1F3A1F;background:#0A120A;color:#E8FFE3;font-size:16px}
#texto{flex:1}#nombre{width:100%}button{height:48px;padding:0 16px;border:0;border-radius:12px;background:#39FF14;color:#041004;font-weight:700;font-size:15px}
</style></head><body><main>
<h1>Mini chat de prueba</h1>
<div id="estado" role="status">Conectando...</div>
<div id="lista"></div>
<input id="nombre" maxlength="20" autocomplete="off" placeholder="Tu nombre" aria-label="Tu nombre">
<form id="f"><input id="texto" maxlength="200" autocomplete="off" placeholder="Escribe un mensaje..." aria-label="Mensaje"><button>ENVIAR</button></form>
</main><script>
const $ = id => document.getElementById(id);
let ws, pais = "", ms = "", total = 1, reintento;
const nombrePais = c => { try { return new Intl.DisplayNames(["es"], { type: "region" }).of(c); } catch (_) { return c; } };
function estado(clase, t) { $("estado").className = clase; $("estado").textContent = t; }
function pintar() { estado("si", "✓ Conectado desde " + nombrePais(pais) + (ms === "" ? "" : " · " + ms + " ms") + " · " + total + (total === 1 ? " persona" : " personas")); }
function agregar(m) {
  const d = document.createElement("div"); d.className = "m";
  const b = document.createElement("b"); b.textContent = m.nombre + " · " + nombrePais(m.pais);
  const s = document.createElement("small"); s.textContent = " " + new Date(m.fecha).toLocaleTimeString("es", { hour: "numeric", minute: "2-digit" });
  d.append(b, m.texto, s); $("lista").append(d); $("lista").scrollTop = $("lista").scrollHeight;
}
const ping = () => { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ tipo: "ping", t: Date.now() })); };
function conectar() {
  ws = new WebSocket(location.origin.replace("http", "ws") + location.pathname + "/ws");
  const lento = setTimeout(() => ws.close(), 15000);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.tipo === "historial") { clearTimeout(lento); pais = m.pais; $("lista").textContent = ""; m.mensajes.forEach(agregar); pintar(); ping(); }
    if (m.tipo === "pong") { ms = Date.now() - m.t; pintar(); }
    if (m.tipo === "conectados") { total = m.total; if (pais) pintar(); }
    if (m.tipo === "mensaje") agregar(m);
  };
  ws.onclose = () => { clearTimeout(lento); estado("no", "✗ Sin conexión con el chat. Reintentando..."); clearTimeout(reintento); reintento = setTimeout(conectar, 3000); };
}
$("f").addEventListener("submit", e => {
  e.preventDefault();
  const texto = $("texto").value.trim();
  if (!$("nombre").value.trim()) { $("nombre").focus(); return; }
  if (!texto || ws.readyState !== 1) return;
  ws.send(JSON.stringify({ tipo: "mensaje", nombre: $("nombre").value, texto })); $("texto").value = "";
});
setInterval(ping, 20000); conectar();
</script></body></html>`;
