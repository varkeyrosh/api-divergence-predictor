import fs from "fs";
import SwaggerParser from "@apidevtools/swagger-parser";
import Ajv from "ajv";
import axios from "axios";

const spec = await SwaggerParser.dereference("./openapi.json");
const ajv = new Ajv({ strict: false });

const endpoint = "http://localhost:3000/user/1";
const res = await axios.get(endpoint);
const schema = spec.paths["/user/{id}"].get.responses["200"].content["application/json"].schema;

const validate = ajv.compile(schema);
const valid = validate(res.data);

if (!valid) {
  console.log("❌ Divergence detected:", validate.errors);
  fs.writeFileSync("./divergence_report.json", JSON.stringify(validate.errors, null, 2));
} else {
  console.log("✅ API matches Swagger contract");
}
