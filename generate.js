export const config = { runtime: 'edge' };

export default async function handler(req) {
  try {
    if (req.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    const formData = await req.formData();
    const prompt = formData.get('prompt');
    const size = formData.get('size') || '1024x1024';
    const image = formData.get('image');

    if (!prompt) return new Response('Missing prompt', { status: 400 });
    if (!image) return new Response('Missing image file (field "image")', { status: 400 });

    // Build a new FormData to send to OpenAI
    const ff = new FormData();
    ff.append('image', image, image.name || 'image.png');
    ff.append('prompt', prompt);
    ff.append('size', size);
    ff.append('n', '1');
    ff.append('response_format', 'b64_json');

    const OPENAI_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_KEY) return new Response('Server missing OPENAI_API_KEY', { status: 500 });

    const openaiRes = await fetch('https://api.openai.com/v1/images/edits', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + OPENAI_KEY
      },
      body: ff
    });

    if (!openaiRes.ok) {
      const txt = await openaiRes.text();
      return new Response('OpenAI error: ' + txt, { status: 500 });
    }

    const data = await openaiRes.json();
    const b64 = data?.data?.[0]?.b64_json || null;
    if (!b64) return new Response(JSON.stringify({ error: 'No b64_json in OpenAI response', debug: data }), { status: 500, headers: { 'Content-Type': 'application/json' }});

    return new Response(JSON.stringify({ base64: b64 }), { status: 200, headers: { 'Content-Type': 'application/json' }});
  } catch (err) {
    return new Response('Server error: ' + String(err.message), { status: 500 });
  }
}
