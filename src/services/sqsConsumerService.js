const AWS = require('../config/aws');
const { client } = require('./cacheService');

const sqs = new AWS.SQS();

async function consumirMensagens() {

    const params = {
        QueueUrl: process.env.AWS_SQS_QUEUE_URL,
        MaxNumberOfMessages: 1,
        WaitTimeSeconds: 5
    };

    try {

        const resultado = await sqs.receiveMessage(params).promise();

        if (!resultado.Messages) {

            console.log('Nenhuma mensagem encontrada');
            return;
        }

        for (const mensagem of resultado.Messages) {

            const pedido = JSON.parse(mensagem.Body);

            console.log('Mensagem recebida:');
            console.log(pedido);

            // Salva no ElastiCache
            await client.set(
                `pedido:${pedido.id}`,
                JSON.stringify({
                    ...pedido,
                    status: 'PROCESSADO'
                })
            );

            console.log('Pedido salvo no cache');

            // Remove mensagem da fila
            await sqs.deleteMessage({
                QueueUrl: process.env.AWS_SQS_QUEUE_URL,
                ReceiptHandle: mensagem.ReceiptHandle
            }).promise();

            console.log('Mensagem removida da fila');
        }

    } catch (erro) {

        console.error('Erro ao consumir mensagens:', erro);
    }
}

module.exports = {
    consumirMensagens
};