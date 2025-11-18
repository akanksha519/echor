const express = require("express");
const app = express();
app.use(express.json());
app.post("/api/transform", (req, res) => {
  const { sentence } = req.body;

  if (!sentence || typeof sentence !== "string") {
    return res.status(400).json({ error: "Please provide a valid sentence" });
  }

  const words = sentence.split(" ");
  const word_count = words.length;
  const unique_words = [...new Set(words.map(w => w.toLowerCase()))];
  const reversed_sentence = words.reverse().join(" ");

  res.json({
    word_count,
    unique_words,
    reversed_sentence
  });
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
