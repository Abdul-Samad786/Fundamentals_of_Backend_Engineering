// /* RabbitMQ */
// const amqp = require("amqplib");

// const msg = {number: process.argv[2]}
// connect();
// async function connect() {

//     try {
//         const amqpServer = "amqp://nglmacqx:p_6YmTVYdixe35qNkgIGd4AtCcIzr2ld@puffin.rmq2.cloudamqp.com/nglmacqx"
//         const connection = await amqp.connect(amqpServer)
//         const channel = await connection.createChannel();
//         await channel.assertQueue("jobs");
//         await channel.sendToQueue("jobs", Buffer.from(JSON.stringify(msg)))
//         console.log(`Job sent successfully ${msg.number}`);
//         await channel.close();
//         await connection.close();
//     }
//     catch (ex){
//         console.error(ex)
//     }

// }
/* RabbitMQ */
const amqp = require("amqplib");

const msg = { number: process.argv[2] };
connect();

async function connect() {
    try {
        const amqpServer = "amqp://nglmacqx:p_6YmTVYdixe35qNkgIGd4AtCcIzr2ld@puffin.rmq2.cloudamqp.com/nglmacqx"
        const connection = await amqp.connect(amqpServer);
        const channel = await connection.createChannel();
        await channel.assertQueue("jobs");
        await channel.sendToQueue("jobs", Buffer.from(JSON.stringify(msg)));
        console.log(`Job sent successfully ${msg.number}`);
        await channel.close();
        await connection.close();
    } catch (ex) {
        console.error(ex);
    }
}   // ← only ONE closing brace here, the extra one was removed