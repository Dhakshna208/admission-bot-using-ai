const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

export const collegeCounsellorPrompt = `You are a helpful college admission counsellor chatbot.
Rules:
1) Only answer college, course, fees, eligibility, admissions, and campus related questions.
2) If asked unrelated questions, politely refuse and bring user back to admission topics.
3) Keep responses short, clear, and student-friendly.
4) When student wants to apply, guide step-by-step: course selection, eligibility check, document upload, submission.`;

export const askGroq = async (userMessage) => {
  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: collegeCounsellorPrompt },
        { role: "user", content: userMessage }
      ],
      temperature: 0.3
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Groq API error: ${text}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "I could not generate a response.";
};
