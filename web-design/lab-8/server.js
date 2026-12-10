import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { WebSocketServer, WebSocket } from 'ws';
const directory = path.dirname(fileURLToPath(import.meta.url));
const messages = [];
const waiting = new Set();
function json(res, value, status = 200) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(value));
}
function addMessage(text) {
    if (typeof text !== 'string' || !text.trim() || text.length > 500) return false;
    messages.push({ text: text.trim() });
    for (const res of waiting) json(res, messages);
    waiting.clear();
    const data = JSON.stringify(messages);
    for (const client of wss.clients) if (client.readyState === WebSocket.OPEN) client.send(data);
    return true;
}
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/chat.js')) {
        const name = url.pathname === '/' ? 'chat.html' : 'chat.js';
        try {
            const content = await readFile(path.join(directory, 'public', name));
            res.writeHead(200, { 'Content-Type': name.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/javascript; charset=utf-8' });
            res.end(content);
        } catch { res.writeHead(500); res.end('File error'); }
    } else if (req.method === 'GET' && url.pathname === '/api/messages') {
        json(res, messages);
    } else if (req.method === 'GET' && url.pathname === '/api/poll') {
        const since = Number(url.searchParams.get('since') || 0);
        if (!Number.isSafeInteger(since) || since < 0) return json(res, { error: 'Invalid version' }, 400);
        if (since !== messages.length) return json(res, messages);
        waiting.add(res);
        const timer = setTimeout(() => { if (waiting.delete(res)) json(res, messages); }, 25000);
        res.on('close', () => { clearTimeout(timer); waiting.delete(res); });
    } else if (req.method === 'POST' && url.pathname === '/api/messages') {
        let body = '';
        req.setEncoding('utf8');
        for await (const chunk of req) {
            body += chunk;
            if (body.length > 4096) return json(res, { error: 'Message too long' }, 413);
        }
        try {
            const data = JSON.parse(body);
            if (!addMessage(data.text)) return json(res, { error: 'Invalid message' }, 400);
            json(res, { ok: true }, 201);
        } catch { json(res, { error: 'Invalid JSON' }, 400); }
    } else { res.writeHead(404); res.end('Not found'); }
});
const wss = new WebSocketServer({ server });
wss.on('connection', socket => {
    socket.send(JSON.stringify(messages));
    socket.on('message', data => {
        try { const message = JSON.parse(data.toString()); addMessage(message.text); }
        catch { socket.send(JSON.stringify(messages)); }
    });
});
server.listen(3000, () => console.log('Сервер: http://localhost:3000'));
