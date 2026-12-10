const mode = new URLSearchParams(location.search).get('mode') || 'ajax';
const list = document.querySelector('#messages');
const status = document.querySelector('#status');
const input = document.querySelector('#text');
document.querySelector('#title').textContent = `Сообщения: ${mode}`;
let version = 0;
function render(messages) {
    list.replaceChildren(...messages.map(message => {
        const item = document.createElement('li');
        item.textContent = message.text;
        return item;
    }));
    version = messages.length;
}
async function refresh() {
    const response = await fetch('/api/messages');
    if (!response.ok) throw new Error('Не удалось получить сообщения');
    render(await response.json());
}
let socket;
async function start() {
    await refresh();
    if (mode === 'ajax') {
        setInterval(() => refresh().catch(showError), 2000);
    } else if (mode === 'comet') {
        while (true) {
            const response = await fetch(`/api/poll?since=${version}`);
            if (!response.ok) throw new Error('Ошибка long polling');
            render(await response.json());
        }
    } else if (mode === 'ws') {
        socket = new WebSocket(`${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}`);
        socket.onmessage = event => render(JSON.parse(event.data));
        socket.onopen = () => { status.textContent = 'Соединение установлено'; };
        socket.onclose = () => { status.textContent = 'Соединение закрыто'; };
    }
}
function showError(error) { status.textContent = error.message; status.className = 'error'; }
document.querySelector('#form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    try {
        if (mode === 'ws') {
            if (!socket || socket.readyState !== WebSocket.OPEN) throw new Error('Нет соединения');
            socket.send(JSON.stringify({ text }));
        } else {
            const response = await fetch('/api/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) });
            if (!response.ok) throw new Error('Не удалось отправить сообщение');
        }
        input.value = '';
    } catch (error) { showError(error); }
});
start().catch(showError);
