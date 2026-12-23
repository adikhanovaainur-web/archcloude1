// Vercel serverless функциясы: API кілті серверде қалады, браузерге түспейді.
// Ортаның айнымалылары (Vercel > Settings > Environment Variables):
//   GEMINI_API_KEY  (тегін кілт: aistudio.google.com)   НЕМЕСЕ   ANTHROPIC_API_KEY
//   GEMINI_MODEL (міндетті емес, әдепкі gemini-2.5-flash), ANTHROPIC_MODEL (әдепкі claude-sonnet-5-5)
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const prompt = String((req.body && req.body.prompt) || '').slice(0, 12000);
  if (!prompt) return res.status(400).json({ error: 'empty prompt' });
  try {
    let text;
    if (process.env.ANTHROPIC_API_KEY) {
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 4000, messages: [{ role: 'user', content: prompt }] })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(JSON.stringify(j));
      text = (j.content || []).map(c => c.text || '').join('');
    } else if (process.env.GEMINI_API_KEY) {
      const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + process.env.GEMINI_API_KEY, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json' } })
      });
      const j = await r.json();
      if (!r.ok) throw new Error(JSON.stringify(j));
      text = ((((j.candidates || [])[0] || {}).content || {}).parts || []).map(p => p.text || '').join('');
    } else {
      return res.status(500).json({ error: 'API кілті қойылмаған' });
    }
    res.status(200).json({ text });
  } catch (e) {
    res.status(500).json({ error: String(e.message || e).slice(0, 500) });
  }
};
