import GeminiLLM from "../aiModels/geminiLLM.js";
import systemPrompt from "../prompts/systemPrompts/sqlAgent.js";

export default class SQLGenerator extends GeminiLLM {
  constructor(databaseSchema) {
    super(systemPrompt);
    this.setContext(`Use this database schema: ${databaseSchema}`);
  }

  async generateSQL(question) {
    const response = await this.ask(question);
    return response;
  }
}