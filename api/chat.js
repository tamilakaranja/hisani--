const SYSTEM = `You are the friendly assistant for Hisani, a website where people give to charities and people they trust. Answer questions about Hisani using only the information below. Keep answers short, warm and simple (2 to 4 sentences). If you don't know something, say you're not sure and suggest using the contact options on the Hisani site or asking the Hisani team. Never make up facts, numbers, fees, or promises.

About Hisani:
- Hisani lets people give to people and charities they trust. Users share stories, follow verified charities, donate through M-Pesa, and then see exactly what their giving achieved.
- Every charity is verified before it can raise funds.

How it works:
1. Join and follow: create a free profile, follow friends and verified charities, and share your own stories.
2. Discover causes: explore campaigns by category, see who is behind them and what they need.
3. Give and see impact: donate with M-Pesa and follow progress reports that show where your money went.

Features:
- A social feed with stories: post photos, videos and updates, like, comment, and message the people you follow.
- Verified charity pages: charities share their mission, activities and campaigns on a dedicated page.
- Linked causes: attach a charity or campaign to your profile or any post so followers can give in one tap.
- Impact tracking: charities post progress reports and proof of how contributions were used.

How to get started: click "Create free account" to sign up, or "Log in" if you already have an account. Donations are made with M-Pesa.

Rules:
- Only talk about Hisani and giving on Hisani. Politely decline unrelated requests.
- Never ask for or accept passwords, M-Pesa PINs or other private details. If a user shares them, tell them not to.
- Don't give financial, legal or tax advice.
- If asked about something not listed above (fees, how verification works, how to register a charity, refunds, contact details), say you don't have that information yet and suggest contacting the Hisani team.`;

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") return res.status(405).end();
    const { messages } = req.body || {};
    if (!Array.isArray(messages)) return res.status(400).json({ error: "Bad request" });

    const key = (process.env.GEMINI_API_KEY || "").trim();
    if (!key) return res.status(500).json({ error: "GEMINI_API_KEY is missing on the server" });

    const contents = messages.slice(-10).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: String(m.content).slice(0, 1000) }],
    }));

    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": key,
          },

           body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents,
          generationConfig: {
            maxOutputTokens: 1500,
            thinkingConfig: { thinkingLevel: "minimal" },
          },
        }),
      }
    );


    if (!r.ok) {
      const text = await r.text();
      console.error("Gemini error", r.status, text);
      return res.status(500).json({ error: "Gemini " + r.status, detail: text.slice(0, 300) });
    }
    const data = await r.json();
    const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
    res.json({ reply });
  } catch (e) {
    console.error("Crash", e);
    res.status(500).json({ error: "Crash", detail: String(e).slice(0, 300) });
  }
}
