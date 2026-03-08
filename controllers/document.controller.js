const { randomUUID } = require("crypto");
const sequelize = require("../config/db");
const { createEmbedding } = require("../services/embedding.service");

async function addDocument(req, res) {
  try {
    const { content } = req.body;

    if (!content || typeof content !== "string") {
      return res.status(400).json({ error: "content is required" });
    }

    const embedding = await createEmbedding(content);
    const id = randomUUID();
    const vector = `[${embedding.join(",")}]`;

    const [rows] = await sequelize.query(
      `
        INSERT INTO documents (id, content, embedding)
        VALUES (:id, :content, CAST(:embedding AS vector))
        RETURNING id, content, embedding, created_at
      `,
      {
        replacements: { id, content, embedding: vector },
      },
    );

    return res.json(rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

module.exports = { addDocument };
