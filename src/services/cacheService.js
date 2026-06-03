const redis = require('redis');

require('dotenv').config();

const client = redis.createClient({
    socket: {
        host: process.env.CACHE_HOST,
        port: process.env.CACHE_PORT
    }
});

client.on('error', (err) => {
    console.error('Erro no cache:', err);
});

async function conectarCache() {

    if (!client.isOpen) {

        await client.connect();

        console.log('Cache conectado');
    }
}

module.exports = {
    client,
    conectarCache
};