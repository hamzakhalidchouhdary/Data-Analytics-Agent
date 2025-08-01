import { GoogleGenerativeAI } from "@google/generative-ai";

class GeminiLLM {
  #model
  #content
  constructor(systemPrompt) {
    const genAI = new GoogleGenerativeAI(process.env.AI_STUDIO_API_KEY);
    this.#model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", systemInstruction: systemPrompt});
    this.#content = [];
  }

  async setContext(context = '') {
    this.#content.push('system', context);
  }

  async ask(question) {
    try{

      this.#content.push('user', question);
      const response = await this.#model.generateContent(this.#content);
      return response.response.text();
    } catch(err) {
      throw err;
    }
  }
}

export default GeminiLLM;