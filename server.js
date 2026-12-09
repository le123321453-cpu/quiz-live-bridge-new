const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "QUIZ LIVE Bridge is running" });
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/api/quiz-comment", (req, res) => {
  const secret = process.env.QUIZ_COMMENT_SECRET;
  const auth = req.headers.authorization || "";

  if (!secret) {
    return res.status(503).json({
      error: "Server secret is not configured"
    });
  }

  if (auth !== `Bearer ${secret}`) {
    return res.status(401).json({
      error: "Unauthorized"
    });
  }

  const { type, username, comment } = req.body || {};
  const allowed = ["comment", "viewer_join", "heart"];

  if (!allowed.includes(type)) {
    return res.status(400).json({
      error: "Invalid event type"
    });
  }

  console.log("QUIZ LIVE EVENT:", {
    type,
    username: username || "Viewer",
    comment: comment || ""
  });

  res.json({
    received: true,
    type,
    username: username || "Viewer"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("QUIZ LIVE Bridge running on port " + PORT);
});
