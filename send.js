const amqp = require("amqplib");

async function producer() {
  try {
    // 1. Connect to RabbitMQ
    const conn = await amqp.connect("amqp://localhost");

    // 2. Create a channel
    const channel = await conn.createChannel();

    // 3. Declare a queue
    const queue1 = "harman";
    await channel.assertQueue(queue1, { durable: false });

    // 4. Send a message
    const message = "Hi Harman team";
    channel.sendToQueue(queue1, Buffer.from(message));
    console.log(" [x] Sent:", message);

    // 5. Close connection after a short delay
    setTimeout(() => {
      conn.close();
      process.exit(0);
    }, 500);
  } catch (err) {
    console.log("Error:", err);
  }
}

producer();