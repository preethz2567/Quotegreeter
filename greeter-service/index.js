const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

const QUOTES_SERVICE_URL =
  process.env.QUOTES_SERVICE_URL || "http://127.0.0.1:5001";

//used LOgging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

function getTimeBasedGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning!";
  if (hour < 18) return "Good afternoon!";
  return "Good evening!";
}


app.get("/greeting", async (req, res) => {
  try {
    const response = await axios.get(`${QUOTES_SERVICE_URL}/quotes/random`, {
      timeout: 3000,
    });
    const { text, author } = response.data;

    res.status(200).json({
      greeting: getTimeBasedGreeting(),
      quote: text,
      author: author,
    });
  } catch (err) {
    console.error("Failed to reach quotes-service:", err.message);
    res.status(502).json({
      error: "Could not fetch a quote right now. Please try again shortly.",
    });
  }
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "greeter-service" });
});

app.listen(PORT, () => {
  console.log(`greeter-service running on port ${PORT}`);
  console.log(`Pointing at quotes-service: ${QUOTES_SERVICE_URL}`);
});