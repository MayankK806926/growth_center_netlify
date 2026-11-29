async function callModel(apiKey, model, systemPrompt, contents, disableThinking) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const genConfig = { temperature: 0.2, maxOutputTokens: 450 };
  if (disableThinking) {
    genConfig.thinkingConfig = { thinkingBudget: 0 };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8500);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt || "" }] },
        contents: Array.isArray(contents) ? contents : [],
        generationConfig: genConfig
      })
    });
    const data = await response.json().catch(() => ({}));
    return { ok: response.ok, status: response.status, data };
  } finally {
    clearTimeout(timer);
  }
}

exports.handler = async function (event) {
  const headers = { "Content-Type": "application/json" };
  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ configured: Boolean(process.env.GEMINI_API_KEY) })
    };
  }
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { statusCode: 503, headers, body: JSON.stringify({ error: "GEMINI_API_KEY is not set in Netlify Environment Variables." }) };
  }
  try {
    const rawBody = event.isBase64Encoded
      ? Buffer.from(event.body || "", "base64").toString("utf8")
      : (event.body || "{}");
    const { systemPrompt, contents, model } = JSON.parse(rawBody);
    const targetModel = (!model || model === "gemini-2.5-flash" || model === "gemini-2.0-flash")
      ? "gemini-3.8-flash"
      : model;

    // Try with thinking disabled first so response finishes in 1-2s (well inside Netlify's 10s limit)
    let result = await callModel(apiKey, targetModel, systemPrompt, contents, true);
    if (!result.ok && result.status === 400 && /thinking/i.test(result.data?.error?.message || "")) {
      result = await callModel(apiKey, targetModel, systemPrompt, contents, false);
    }

    if (!result.ok) {
      return {
        statusCode: result.status,
        headers,
        body: JSON.stringify({ error: result.data?.error?.message || `Gemini HTTP ${result.status}` })
      };
    }
    const parts = result.data?.candidates?.[0]?.content?.parts || [];
    const replyText = parts.filter(p => !p.thought).map(p => p.text || "").join("").trim();
    return { statusCode: 200, headers, body: JSON.stringify({ replyText, model: targetModel }) };
  } catch (err) {
    const msg = err.name === "AbortError"
      ? "Gemini request exceeded 8.5s Netlify limit; try a shorter question."
      : (err.message || "Proxy error");
    return { statusCode: 504, headers, body: JSON.stringify({ error: msg }) };
  }
};
