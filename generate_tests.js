// generate_tests.js
import fs from "fs";

const reportPath = "./divergence_report.json";
if (!fs.existsSync(reportPath)) {
  console.error("❌ divergence_report.json not found. Run detect_divergence.js first.");
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
const tests = [];

report.forEach((item) => {
  const path = item.path || "/user/1";
  const method = "GET"; // You can extend logic later for POST, PUT, etc.

  if (item.type === "schema-mismatch" || item.type === "field-removed") {
    tests.push({
      name: `Validate schema for ${path}`,
      curl: `curl -X ${method} "http://localhost:3000${path}" -H "accept: application/json"`,
      category: "positive",
    });
  } else if (item.type === "call-error" || item.type === "call-exception") {
    tests.push({
      name: `Negative Test for ${path}`,
      curl: `curl -X ${method} "http://localhost:3000${path}" -H "accept: application/json"`,
      category: "negative",
    });
  }
});

fs.writeFileSync("./generated_tests.json", JSON.stringify(tests, null, 2));
console.log(`✅ Generated ${tests.length} test cases for KaneAI.`);
