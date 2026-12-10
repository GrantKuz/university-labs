import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function ProgressBar({ speed }) {
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        if (progress >= 100) return;
        const timer = setInterval(() => setProgress(value => Math.min(value + 1, 100)), speed);
        return () => clearInterval(timer);
    }, [speed, progress === 100]);
    return <section><h2>Скорость: {speed} мс</h2><div className="track"><div className="fill" style={{ width: `${progress}%` }} /></div>
        <p>{progress}% {progress === 100 && '— Готово!'}</p>
        {progress === 100 && <button onClick={() => setProgress(0)}>Заново</button>}</section>;
}
function App() {
    return <main><h1>Лабораторная работа № 8</h1><h2>Задание 1. ProgressBar</h2>
        <ProgressBar speed={50} /><ProgressBar speed={100} />
        <h2>Задания 2 и 3. Обмен сообщениями</h2><p>Запустите сервер и откройте нужный вариант в двух вкладках:</p>
        <ul><li><a href="http://localhost:3000/?mode=ajax">AJAX</a></li><li><a href="http://localhost:3000/?mode=comet">Long polling</a></li><li><a href="http://localhost:3000/?mode=ws">WebSocket</a></li></ul></main>;
}
createRoot(document.getElementById('root')).render(<App />);
