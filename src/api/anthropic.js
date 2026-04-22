// Vercel serverless function to proxy requests to Anthropic securely.
// Expects ANTHROPIC_API_KEY to be set in Vercel environment variables.
export default async function handler(req, res) {
  const key = process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY;
  if (!key) {
    return res.status(500).json({ error: 'Missing server Anthropic API key (ANTHROPIC_API_KEY).' });
  }

  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: req.method || 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01'
      },

      body: req.method === 'GET' ? undefined : JSON.stringify(req.body),
    });

    const text = await resp.text();
    // Forward status and body
    res.status(resp.status).setHeader('Content-Type', 'application/json').send(text);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
}

