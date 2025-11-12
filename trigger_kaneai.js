// trigger_kaneai.js
import fs from "fs";
import axios from "axios";

const LT_USERNAME = process.env.LT_USERNAME;
const LT_ACCESS_KEY = process.env.LT_ACCESS_KEY;
const tests = JSON.parse(fs.readFileSync("./generated_tests.json", "utf8"));

async function sendBatchToKaneAI() {
  if (!tests.length) {
    console.log("⚠️ No tests to send. Skipping KaneAI trigger.");
    return;
  }

  console.log(`🚀 Sending ${tests.length} API tests to KaneAI...`);

  try {
    const response = await axios.post(
      "https://api.lambdatest.com/kaneai/api-tests/batch", // Example endpoint for bulk test creation
      {
        project: "API Divergence Predictor",
        batchName: `Build-${Date.now()}`,
        tests: tests.map((t) => ({
          name: t.name,
          curl: t.curl,
          autoValidate: true,
          category: t.category,
        })),
      },
      {
        auth: { username: LT_USERNAME, password: LT_ACCESS_KEY },
        headers: { "Content-Type": "application/json" },
      }
    );

    console.log(`✅ KaneAI acknowledged batch: ${response.status}`);
    console.log("🧠 KaneAI will now auto-validate and add 200 responses to your test suite.");
  } catch (err) {
    console.error("❌ Error sending batch to KaneAI:", err.response?.data || err.message);
  }
}

sendBatchToKaneAI();
