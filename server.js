const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

let db;

// Connect to MongoDB
async function connectDB() {
  await client.connect();
  db = client.db("studentDashboard");
  console.log("MongoDB Connected");
}

connectDB();

// Add Task
app.post("/tasks", async (req, res) => {
  const { title, description, deadline } = req.body;

  const newTask = {
    title,
    description,
    deadline,
    completed: false,
    createdAt: new Date()
  };

  const result = await db.collection("tasks").insertOne(newTask);
  res.json(result);
});

// Get All Tasks
app.get("/tasks", async (req, res) => {
  const tasks = await db.collection("tasks").find().toArray();
  res.json(tasks);
});

// Update Task (Mark Complete/Undo)
app.put("/tasks/:id", async (req, res) => {
  const id = req.params.id;
  const { completed } = req.body;

  await db.collection("tasks").updateOne(
    { _id: new ObjectId(id) },
    { $set: { completed: completed } }
  );

  res.json({ message: "Task updated" });
});

// Delete Task
app.delete("/tasks/:id", async (req, res) => {
  const id = req.params.id;

  await db.collection("tasks").deleteOne({
    _id: new ObjectId(id)
  });

  res.json({ message: "Task deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});