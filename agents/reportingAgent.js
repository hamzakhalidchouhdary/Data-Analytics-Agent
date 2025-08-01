import GeminiLLM from "../aiModels/geminiLLM.js";
import systemPrompt from "../prompts/systemPrompts/reportAgent.js";

export default class ReportingAgent extends GeminiLLM {
  constructor() {
    super(systemPrompt);
  }

  async generateReport(data, query) {
    this.setContext(`Reporting data: ${data}`)
    const response = await this.ask(query);
    return response;
  }
}