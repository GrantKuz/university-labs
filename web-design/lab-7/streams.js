const fs = require('node:fs');
const path = require('node:path');
const { Transform, finished } = require('node:stream');
const { pipeline } = require('node:stream/promises');
const { StringDecoder } = require('node:string_decoder');
const { promisify } = require('node:util');
const finishedAsync = promisify(finished);
const input = path.join(__dirname, 'input.txt');
const copy = path.join(__dirname, 'copy.txt');
const result = path.join(__dirname, 'result.txt');

// Задание 2
function readChunks(file) {
    return new Promise((resolve, reject) => {
        let count = 0;
        let characters = 0;
        const stream = fs.createReadStream(file, { highWaterMark: 16, encoding: 'utf8' });
        stream.on('data', chunk => {
            count++;
            characters += Array.from(chunk).length;
            console.log(`Фрагмент ${count}:`, JSON.stringify(chunk));
        });
        stream.on('end', () => {
            console.log('Фрагментов:', count, 'символов:', characters);
            resolve();
        });
        stream.on('error', reject);
    });
}
async function copyWithPipe() {
    const source = fs.createReadStream(input);
    const destination = fs.createWriteStream(copy);
    source.on('error', err => destination.destroy(err));
    source.pipe(destination);
    await finishedAsync(destination);
    const [original, copied] = await Promise.all([
        fs.promises.readFile(input), fs.promises.readFile(copy)
    ]);
    console.log('Копия совпадает:', original.equals(copied));
}

// Задание 3
class UpperCase extends Transform {
    constructor() {
        super();
        this.decoder = new StringDecoder('utf8');
        this.characters = 0;
    }
    transformText(text) {
        this.characters += Array.from(text).length;
        return text.toUpperCase();
    }
    _transform(chunk, encoding, callback) {
        callback(null, this.transformText(this.decoder.write(chunk)));
    }
    _flush(callback) {
        callback(null, this.transformText(this.decoder.end()));
    }
}
async function transformFile(file, destination) {
    const upper = new UpperCase();
    await pipeline(fs.createReadStream(file, { highWaterMark: 16 }), upper, destination, { end: destination !== process.stdout });
    return upper.characters;
}
async function main() {
    await readChunks(input);
    try { await readChunks(path.join(__dirname, 'missing.txt')); }
    catch (err) { console.log('Ошибка чтения:', err.code); }
    await copyWithPipe();
    const count = await transformFile(input, fs.createWriteStream(result));
    console.log('Обработано символов:', count);
    try { await transformFile(path.join(__dirname, 'missing.txt'), fs.createWriteStream(result + '.tmp')); }
    catch (err) { console.log('Ошибка pipeline:', err.code); }
    finally { await fs.promises.rm(result + '.tmp', { force: true }); }
    console.log('Результат в консоли:');
    await transformFile(input, process.stdout);
}
main().catch(err => { console.error('Ошибка:', err.message); process.exitCode = 1; });
