const express = require("express");

const router = express.Router();

const { addDocument } = require("./../controllers/document.controller");
const { askQuestion } = require("./../controllers/ask.controller");

router.post("/documents", addDocument);

router.post("/ask", askQuestion);

module.exports = router;
