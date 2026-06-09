export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Retrieve your automation webhook URL from Vercel Environment Variables
  // Defaults to a placeholder so the build won't crash
  const webhookUrl = process.env.WEBHOOK_URL || 'https://YOUR_WEBHOOK_URL';

  try {
    // Forward the JSON payload to the webhook (Make/n8n/Zapier)
    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });

    if (!webhookResponse.ok) {
      console.error(`Webhook error: ${webhookResponse.status}`);
      return res.status(502).json({ error: 'Failed to deliver to automation webhook.' });
    }

    // Instantly return 200 OK so the frontend UI resolves immediately.
    // The webhook backend handles downstream emails/Excel processing asynchronously.
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Serverless Proxy Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
