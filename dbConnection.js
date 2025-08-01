import { Client } from "pg";
import sqlValidator from "./utilities/sqlValidator.js";

export default class DBConnection {
  #connectionConfig;
  #client;

  constructor() {
    this.#client = null;
    this.#connectionConfig = {
      connectionString: process.env.PGDBURL,
    };
  }

  async #connect() {
    this.#client = new Client(this.#connectionConfig);
    await this.#client.connect();
  }

  async #disconnect() {
    await this.#client.end();
    this.#client = null;
  }

  #validateSQL(query) {
    const dangerousKeywords = [
      "DROP",
      "DELETE",
      "UPDATE",
      "INSERT",
      "ALTER",
      "TRUNCATE",
      "CREATE",
    ];
    if (
      dangerousKeywords.some((keyword) =>
        query.toLowerCase().includes(keyword.toLowerCase())
      )
    ) {
      throw new Error(
        `${query} contains dangerous keywords ${dangerousKeywords.join(
          ", "
        )} are not allowed`
      );
    }

    if (!query.trim().toUpperCase().startsWith("SELECT")) {
      throw new Error(`${query} is not a valid SELECT query`);
    }
  }

  async query(query, params) {
    try {
      this.#validateSQL(query);
      await this.#connect();
      const result = await this.#client.query(query, params);
      return result;
    } finally {
      await this.#disconnect();
    }
  }
}
