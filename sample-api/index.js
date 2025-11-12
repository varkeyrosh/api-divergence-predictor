import express from "express";
const app = express();
app.use(express.json());

app.get("/user/:id", (req, res) => {
  // Divergence: swagger says id is string, we return a number
  res.json({ id: Number(req.params.id), name: "Alice", age: 25 });
});

app.listen(3000, () => console.log("API running on port 3000"));
