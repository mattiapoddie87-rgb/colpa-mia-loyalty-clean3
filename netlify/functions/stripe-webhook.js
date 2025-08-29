const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async ({ headers, body }) => {
  const sig = headers['stripe-signature'];
  try {
    const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    console.log("Evento ricevuto:", event.type);
    return { statusCode: 200, body: JSON.stringify({ received: true }) };
  } catch (err) {
    return { statusCode: 400, body: `Webhook Error: ${err.message}` };
  }
};
