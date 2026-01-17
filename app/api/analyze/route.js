import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function POST(req) {
  try {
    const { text } = await req.json();

    if (!text || !text.trim()) {
      return Response.json(
        { error: "No text provided" },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Summarize the text and determine its overall sentiment. Return the result in this format:\n\nSummary:\n<summary>\n\nSentiment:\n<Positive | Neutral | Negative>"
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    return Response.json({
      result: completion.choices[0].message.content
    });

  } catch (error) {
    console.error("OpenAI Error:", error);
    return Response.json(
      { error: "AI request failed" },
      { status: 500 }
    );
  }
}
