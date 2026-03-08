# Mini RAG Demo

A small Retrieval-Augmented Generation (RAG) project built with Node.js, Express, PostgreSQL, `pgvector`, local transformer embeddings, and Groq.

This project lets you:
- store documents with embeddings
- retrieve relevant content using vector similarity
- generate answers grounded in stored data
- demo the full flow from a simple one-screen frontend

## Tech Stack

- Node.js
- Express
- PostgreSQL
- pgvector
- `@xenova/transformers`
- Groq API

## Features

- `POST /documents` to store document content and embeddings
- `POST /ask` to ask questions over stored documents
- static frontend at `/` for quick demo and recording
- file upload support for `.txt`, `.md`, and `.json`

## Project Flow

1. Add a document
2. Generate an embedding
3. Store the embedding in PostgreSQL with `pgvector`
4. Embed the user question
5. Retrieve similar content
6. Send retrieved context to the LLM
7. Return the answer

## API Endpoints

### `POST /documents`

Request:

```json
{
  "content": "Node.js is a runtime environment for JavaScript."
}
```

Response:

```json
{
  "id": "some-uuid",
  "content": "Node.js is a runtime environment for JavaScript.",
  "embedding": "...",
  "created_at": "2026-03-08T05:38:31.098Z"
}
```

### `POST /ask`

Request:

```json
{
  "question": "What is Node.js?"
}
```

Response:

```json
{
  "answer": "Node.js is a runtime environment for JavaScript."
}
```

## Frontend Demo

After starting the server, open:

```text
http://localhost:5000
```

The page includes:
- document input
- file upload
- ask form
- answer display
- small demo console for recording or screenshots

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env`

Example:

```env
DB_NAME=ragdb
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
PORT=5000
GROQ_API_KEY=your_groq_api_key
```

### 3. Make sure PostgreSQL is ready

Requirements:
- PostgreSQL running locally
- `pgvector` extension installed
- a `documents` table available

Current project expects a table similar to:

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE documents (
  id uuid PRIMARY KEY,
  content text,
  embedding vector(1536),
  created_at timestamp DEFAULT CURRENT_TIMESTAMP
);
```

### 4. Start the server

```bash
node server.js
```

## Notes

- The app uses local transformer embeddings and pads them to match the current `vector(1536)` database schema.
- This is a minimal RAG demo, not a production-ready system.
- Chunking, citations, reranking, and evaluation are not implemented yet.

## Next Improvements

- add chunking for long documents
- return retrieved source snippets
- improve prompt quality
- add evaluation for retrieval and answers
- deploy frontend and backend for a live demo

## Demo Use

This project is suitable for:
- GitHub portfolio
- LinkedIn demo post
- short screen recording
- learning the end-to-end RAG workflow
