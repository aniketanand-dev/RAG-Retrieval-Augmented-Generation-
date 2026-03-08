const sequelize = require("./../config/db");

async function searchSimilar(embedding) {
  const vector = `[${embedding.join(",")}]`;
  const query = `
    SELECT content
    FROM documents
    ORDER BY embedding <-> CAST(:embedding AS vector)
    LIMIT 3
  `;

  const results = await sequelize.query(query, {
    replacements: { embedding: vector },
    type: sequelize.QueryTypes.SELECT,
  });

  return results;
}

module.exports = { searchSimilar };
