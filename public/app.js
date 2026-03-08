const documentContent = document.getElementById("documentContent");
const questionInput = document.getElementById("questionInput");
const documentResult = document.getElementById("documentResult");
const answerResult = document.getElementById("answerResult");
const documentSummary = document.getElementById("documentSummary");
const metricDocumentId = document.getElementById("metricDocumentId");
const metricLastAction = document.getElementById("metricLastAction");
const activityFeed = document.getElementById("activityFeed");
const documentFile = document.getElementById("documentFile");
const addDocumentButton = document.getElementById("addDocumentButton");
const askButton = document.getElementById("askButton");
const fillSampleButton = document.getElementById("fillSampleButton");
const fillQuestionButton = document.getElementById("fillQuestionButton");

const sampleDocument =
  "Node.js is a runtime environment for JavaScript. It lets developers run JavaScript outside the browser and is commonly used for backend services and APIs.";
const sampleQuestion = "What is Node.js used for?";

function setButtonState(button, isLoading, label) {
  button.disabled = isLoading;
  button.textContent = label;
  button.style.opacity = isLoading ? "0.72" : "1";
}

function nowLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function addActivity(title, detail) {
  const item = document.createElement("p");
  item.className = "feed-item";
  item.innerHTML = `<strong>${title}</strong><br>${detail}<br><span class="muted-text">${nowLabel()}</span>`;
  activityFeed.prepend(item);

  while (activityFeed.childElementCount > 5) {
    activityFeed.removeChild(activityFeed.lastElementChild);
  }
}

async function postJson(url, payload) {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const raw = await response.text();
  let body = raw;

  try {
    body = JSON.parse(raw);
  } catch (error) {
    body = raw;
  }

  if (!response.ok) {
    const message =
      typeof body === "string" ? body : body.error || JSON.stringify(body, null, 2);
    throw new Error(message);
  }

  return body;
}

function renderDocumentResult(data) {
  const compact = {
    id: data.id,
    content: data.content,
    created_at: data.created_at,
    embedding_stored: Boolean(data.embedding),
  };

  documentResult.textContent = JSON.stringify(compact, null, 2);
  documentSummary.textContent = `${data.content}\n\nDocument ID: ${data.id}\nStored at: ${data.created_at}`;
  metricDocumentId.textContent = data.id;
  metricLastAction.textContent = "Document stored";
  addActivity("Document stored", `Saved content for retrieval. ID: ${data.id}`);
}

function renderAnswerResult(data, question) {
  answerResult.textContent = data.answer || "No answer returned.";
  metricLastAction.textContent = "Answer generated";
  addActivity("Question answered", `Question: "${question}"`);
}

fillSampleButton.addEventListener("click", () => {
  documentContent.value = sampleDocument;
  addActivity("Sample loaded", "Inserted sample document text into the form.");
});

fillQuestionButton.addEventListener("click", () => {
  questionInput.value = sampleQuestion;
  addActivity("Sample question ready", "Inserted a demo question for the ask API.");
});

documentFile.addEventListener("change", async (event) => {
  const file = event.target.files[0];

  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    documentContent.value = text;
    documentResult.textContent = `Loaded file: ${file.name}\nSize: ${file.size} bytes\nReady to store.`;
    metricLastAction.textContent = "File loaded";
    addActivity("File loaded", `${file.name} was loaded into the document editor.`);
  } catch (error) {
    documentResult.textContent = `Could not read file: ${error.message}`;
    metricLastAction.textContent = "File load failed";
    addActivity("File load failed", error.message);
  }
});

addDocumentButton.addEventListener("click", async () => {
  const content = documentContent.value.trim();

  if (!content) {
    documentResult.textContent = "Enter document content before storing.";
    metricLastAction.textContent = "Missing document";
    addActivity("Store blocked", "No document content was provided.");
    return;
  }

  setButtonState(addDocumentButton, true, "Storing...");
  metricLastAction.textContent = "Calling /documents";

  try {
    const result = await postJson("/documents", { content });
    renderDocumentResult(result);
  } catch (error) {
    documentResult.textContent = `Error: ${error.message}`;
    metricLastAction.textContent = "Document store failed";
    addActivity("Document store failed", error.message);
  } finally {
    setButtonState(addDocumentButton, false, "Store Document");
  }
});

askButton.addEventListener("click", async () => {
  const question = questionInput.value.trim();

  if (!question) {
    answerResult.textContent = "Enter a question before calling the ask API.";
    metricLastAction.textContent = "Missing question";
    addActivity("Ask blocked", "No question was provided.");
    return;
  }

  setButtonState(askButton, true, "Thinking...");
  metricLastAction.textContent = "Calling /ask";
  answerResult.textContent = "Generating answer...";

  try {
    const result = await postJson("/ask", { question });
    renderAnswerResult(result, question);
  } catch (error) {
    answerResult.textContent = `Error: ${error.message}`;
    metricLastAction.textContent = "Ask failed";
    addActivity("Ask failed", error.message);
  } finally {
    setButtonState(askButton, false, "Ask API");
  }
});

documentContent.value = sampleDocument;
questionInput.value = sampleQuestion;
