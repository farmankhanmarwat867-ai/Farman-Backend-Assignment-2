import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

let notes = [];
let nextId = 1;

app.get("/notes", (req, res) => {
  res.json(notes.map(({ id, title }) => ({ id, title })));
});

app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const note = {
    id: nextId++,
    title,
    content,
    createdAt: new Date().toISOString().split("T")[0],
  };

  notes.push(note);
  res.status(201).json(note);
});

app.get("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
});

app.put("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  if (!title || !content) {
    return res.status(400).json({ message: "All fields are required" });
  }

  note.title = title;
  note.content = content;
  res.json(note);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(index, 1);
  res.json({ message: "Note deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
