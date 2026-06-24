export default async ({ req, res, log }) => {

  log("WhatsApp Webhook Active");

  return res.json({
    success: true
  });

};
