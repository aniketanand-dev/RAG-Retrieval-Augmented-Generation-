const { createEmbedding } = require("../services/embedding.service");
const { searchSimilar } = require("../services/vectorSearch.service");
const { askLLM } = require("../services/llm.service");

async function askQuestion(req, res) {
  try {
    const { question } = req.body;

    if (!question || typeof question !== "string") {
      return res.status(400).json({ error: "question is required" });
    }

    const embedding = await createEmbedding(question);
    const docs = await searchSimilar(embedding);
    const context = docs.map((d) => d.content).join("\n");

    const prompt = `
Context:
${context}

Question:
${question}

Answer based on the context.
`;

    const answer = await askLLM(prompt);

    return res.json({ answer });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = { askQuestion };
