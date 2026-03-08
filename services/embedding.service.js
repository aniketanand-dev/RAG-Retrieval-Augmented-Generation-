let extractor;
const VECTOR_DIMENSIONS = 1536;

async function createEmbedding(text) {
  if (!extractor) {
    const { pipeline } = await import("@xenova/transformers");

    extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  }

  const result = await extractor(text, {
    pooling: "mean",
    normalize: true,
  });

  const embedding = Array.from(result.data);

  if (embedding.length > VECTOR_DIMENSIONS) {
    return embedding.slice(0, VECTOR_DIMENSIONS);
  }

  if (embedding.length < VECTOR_DIMENSIONS) {
    return embedding.concat(Array(VECTOR_DIMENSIONS - embedding.length).fill(0));
  }

  return embedding;
}

module.exports = { createEmbedding };
