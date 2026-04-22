// Simple local proxy for development. Run with: node dev-proxy/index.js
// Requires ANTHROPIC_API_KEY in your local environment (.env or exported).
import express from 'express';
import fetch from 'node-fetch';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Manually load .env variables for the proxy
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, '../.env');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf8');
  envConfig.split(/\r?\n/).forEach(line => {
    line = line.trim();
    if (line && !line.startsWith('#')) {
      const [key, ...valueParts] = line.split('=');
      const value = valueParts.join('=').trim();
      if (key) {
        process.env[key.trim()] = value.replace(/^["'](.*)["']$/, '$1'); // Remove quotes if present
      }
    }
  });
}



// Fix for "unable to get local issuer certificate" in some local environments
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const app = express();
app.use(bodyParser.json());

app.post('/api/anthropic', async (req, res) => {
  try {
    const rawKey = process.env.ANTHROPIC_API_KEY || process.env.VITE_ANTHROPIC_API_KEY || process.env.ANTHROPIC_KEY;
    const key = rawKey ? rawKey.trim() : '';
    
    if (!key) return res.status(500).json({ error: 'Missing ANTHROPIC_API_KEY in environment' });
    
    console.log(`Using key with length: ${key.length}`);
    console.log(`Proxying request to Anthropic for model: ${req.body.model}...`);


    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'x-api-key': key,
        'anthropic-version': '2023-06-01'
      },

      body: JSON.stringify(req.body)
    });

    const text = await r.text();
    console.log(`Anthropic responded with status: ${r.status}`);
    
    if (!r.ok) {
      console.error('Anthropic error response:', text);
    }

    res.status(r.status).set('Content-Type', 'application/json').send(text);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PROXY_PORT || 8787;
app.listen(port, () => console.log(`Dev proxy listening on http://localhost:${port}`));
