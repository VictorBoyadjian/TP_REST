const swaggerUi = require("swagger-ui-express");
const fs = require("fs");
const yaml = require("js-yaml");

const swaggerDocs = yaml.load(fs.readFileSync("./openapi.yaml", "utf8"));

module.exports = { swaggerUi, swaggerDocs };
