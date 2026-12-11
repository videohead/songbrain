// Probe for songbrain model-picker endpoint (temporary debug script)
const targets = [
  ['POST', 'http://127.0.0.1:5173/api/llm/models', { llm: {} }],
  ['GET',  'http://127.0.0.1:5173/api/health', null],
  ['POST', 'http://127.0.0.1:5173/songbrain/api/llm/models', { llm: {} }],
];
for (const [method, url, body] of targets) {
  try {
    const opts = { method, headers: { 'Content-Type': 'application/json' } };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(url, opts);
    const text = await res.text();
    console.log(`=== ${method} ${url}`);
    console.log(`status=${res.status} content-type=${res.headers.get('content-type')}`);
    console.log(`body[0:200]=${JSON.stringify(text.slice(0, 200))}`);
  } catch (e) {
    console.log(`=== ${method} ${url}`);
    console.log(`ERROR ${e.message}`);
  }
}