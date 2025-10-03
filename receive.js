// receiver.js
const amqp = require("amqplib");

async function consumer() {
  try {
    // 1. Connect to RabbitMQ
    const conn = await amqp.connect("amqp://localhost");

    // 2. Create a channel
    const channel = await conn.createChannel();

    // 3. Declare the same queue (must be same name as producer)
    const queue1 = "harman";
    await channel.assertQueue(queue1, { durable: false });

    console.log(` [*] Waiting for messages in queue: ${queue1}`);

    // 4. Consume messages
    channel.consume(
      queue1,
      (msg) => {
        if (msg !== null) {
          console.log(" [x] Received:", msg.content.toString());
          channel.ack(msg); // Acknowledge the message
        }
      },
      { noAck: false }
    );
  } catch (err) {
    console.log("Error:", err);
  }
}

// Run the consumer
consumer();