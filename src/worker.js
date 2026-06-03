const { conectarCache } = require('./services/cacheService');
const { consumirMensagens } = require('./services/sqsConsumerService');

async function iniciar() {

    await conectarCache();

    console.log('Worker iniciado');

    setInterval(async () => {

        await consumirMensagens();

    }, 5000);
}

iniciar();