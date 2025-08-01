import dotenv from "dotenv";

dotenv.config();

import DBConnection from "./dbConnection.js";
import dbSchema from "./prompts/dbSchema.js";
import SQLGenerator from "./agents/sqlGenerator.js";
import readUserQuery from "./utilities/cli-prompter.js";
import ReportingAgent from "./agents/reportingAgent.js";

const sqlGenerator = new SQLGenerator(dbSchema);
const reportGenerator = new ReportingAgent();
const dbConnection = new DBConnection();

let userQuery = "";

do {
  try {
    console.log("waiting for user query...");
    userQuery = await readUserQuery();

    if (userQuery === "exit") {
      console.log("exiting...");
      break;
    }

    console.log("generating sql...");
    const sql = await sqlGenerator.generateSQL(userQuery);
    console.log("sql generated");
    console.log("executing sql...");
    const result = await dbConnection.query(sql);
    console.log("sql executed");
    console.log("generating report...");
    const report = await reportGenerator.generateReport(result.rows, userQuery);
    console.log("report generated");
    console.log(report);

    console.log("--------------------------------");
  } catch (err) {
    console.log(`an error occur, please try again ${err.message}`);
  }
} while (true);
