// Netlify serverless function to proxy requests to Anthropic securely.
// Expects ANTHROPIC_API_KEY to be set in Netlify environment variables.
exports.handler = async function(event, context) {
  const key = process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY;
  if (!key) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: 'Missing server Anthropic API key (ANTHROPIC_API_KEY).' }) 
    };
  }

  try {
    const body = event.body ? JSON.parse(event.body) : {};
    
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: event.httpMethod || 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01'
      },

      body: JSON.stringify(body),
    });

    const text = await resp.text();
    return { 
      statusCode: resp.status, 
      headers: { 
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      }, 
      body: text 
    };
  } catch (err) {
    return { 
      statusCode: 500, 
      body: JSON.stringify({ error: String(err) }) 
    };
  }
};

