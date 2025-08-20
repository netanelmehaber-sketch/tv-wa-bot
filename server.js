// server.js
require("dotenv").config();
const express = require("express");
const axios   = require("axios");

const app = express();
app.use(express.json());

const token   = process.env.WABA_TOKEN;
const phoneId = process.env.WABA_PHONE_ID;
const to      = process.env.WA_TO;

app.get("/", (_req, res) => res.send("Bot is running ✅"));

async function sendWA(text) {
  const url = `https://graph.facebook.com/v20.0/${phoneId}/messages`;
  const payload = {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: text }
  };
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
  const r = await axios.post(url, payload, { headers });
  return r.data;
}

app.post("/tv", async (req, res) => {
  try {
    const p = req.body || {};
    const msg =
      `🚨 ${p.side || "SIG"} | ${p.symbol || ""} | TF: ${p.tf || ""}\n` +
      `Price: ${p.price || ""}\nTime: ${p.time || ""}`;
    const result = await sendWA(msg);
    res.json({ ok: true, result });
  } catch (e) {
    console.error("WA error:", e.response?.status, e.response?.data || e.message);
    res.status(500).json({ ok: false, error: e.response?.data || e.message });
  }
});

const port = process.env.PORT || 3000; // Render יספק PORT
app.listen(port, () => console.log(`WA server listening on ${port}`));
