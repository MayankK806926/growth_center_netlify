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
    const { systemPrompt, contents, model = "gemini-2.5-flash" } = JSON.parse(event.body || "{}");
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt || "" }] },
        contents: Array.isArray(contents) ? contents : [],
        generationConfig: { temperature: 0.25, maxOutputTokens: 700 }
      })
    });
    const data = await response.json();
    if (!response.ok) {
      return { statusCode: response.status, headers, body: JSON.stringify({ error: data.error?.message || `Gemini HTTP ${response.status}` }) };
    }
    const replyText = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
    return { statusCode: 200, headers, body: JSON.stringify({ replyText, model }) };
  } catch (err) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: err.message || "Proxy error" }) };
  }
};
